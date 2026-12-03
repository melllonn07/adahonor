import { NextResponse } from "next/server";
import { sendFonnteBatch } from "@/lib/fonnte";
import { createClient } from "@/lib/supabase/server";
import { getGajiPokoks } from "@/services/apiGajiPokok";
import { getTemplateBySlug } from "@/services/apiTemplate";
import {
  FONNTE_TO_NOTIFICATION_SOURCE,
  replaceTemplate,
} from "@/lib/utils";
import { getTransloks } from "@/services/apiTranslok";
import { getMakanKpas } from "@/services/apiMakanKpa";
import { getHonorMakans } from "@/services/apiMakanHonor";

export async function POST(req: Request) {
  const supabase = await createClient();
  let historyId: string | null = null;

  try {
    const { templateName, source } = await req.json();

    if (!templateName) {
      return NextResponse.json(
        {
          success: false,
          error: "templateName wajib diisi",
        },
        { status: 400 },
      );
    }

    if (!source) {
      return NextResponse.json(
        {
          success: false,
          error: "source wajib diisi",
        },
        { status: 400 },
      );
    }

    let employees;

    switch (source) {
      case "gaji_tukin":
        employees = await getGajiPokoks();
        break;

      case "translok":
        employees = await getTransloks();
        break;

      case "makan_kpa":
        employees = await getMakanKpas();
        break;

      case "honor_makan":
        employees = await getHonorMakans();
        break;

      default:
        return NextResponse.json(
          {
            success: false,
            error: `Source "${source}" tidak tersedia`,
          },
          { status: 400 },
        );
    }

    if (!employees || employees.length === 0) {
      return NextResponse.json(
        {
          success: false,
          error: "Data penerima kosong, silakan import data terlebih dahulu",
        },
        { status: 400 },
      );
    }

    const templateData = await getTemplateBySlug(templateName);

    if (!templateData?.content) {
      return NextResponse.json(
        {
          success: false,
          error: `Template "${templateName}" belum dibuat`,
        },
        { status: 400 },
      );
    }

    const recipientSource = FONNTE_TO_NOTIFICATION_SOURCE[source] ?? source;
    const nowIso = new Date().toISOString();

    const { data: historyRow, error: historyInsertError } = await supabase
      .from("scheduled_notifications")
      .insert({
        template_slug: templateName,
        recipient_source: recipientSource,
        scheduled_at: nowIso,
        started_at: nowIso,
        status: "processing",
      })
      .select("id")
      .single();

    if (historyInsertError) {
      console.error("Gagal mencatat history kirim langsung:", historyInsertError);
    } else {
      historyId = historyRow?.id ?? null;
    }

    const recipients = employees.map((employee) => ({
      employeeId: employee.id,
      name: employee.nama,
      target: employee.whatsapp,
      message: replaceTemplate(templateData.content, employee),
    }));

    const { total, sent, failed, results } = await sendFonnteBatch(recipients, {
      delaySeconds: 60,
    });

    if (historyId) {
      const status = failed === 0 ? "accepted" : "failed";
      const errorMessage =
        failed > 0
          ? `${failed} recipient(s) failed; ${sent} accepted`
          : null;

      const { error: historyUpdateError } = await supabase
        .from("scheduled_notifications")
        .update({
          status,
          completed_at: new Date().toISOString(),
          error_message: errorMessage,
        })
        .eq("id", historyId);

      if (historyUpdateError) {
        console.error(
          "Gagal memperbarui history kirim langsung:",
          historyUpdateError,
        );
      }
    }

    return NextResponse.json({
      success: true,
      total,
      sent,
      failed,
      results,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Gagal mengirim notifikasi";

    if (historyId) {
      await supabase
        .from("scheduled_notifications")
        .update({
          status: "failed",
          completed_at: new Date().toISOString(),
          error_message: message.slice(0, 1000),
        })
        .eq("id", historyId);
    }

    return NextResponse.json(
      {
        success: false,
        error: message,
      },
      { status: 500 },
    );
  }
}
