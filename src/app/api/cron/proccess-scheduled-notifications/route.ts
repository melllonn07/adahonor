import { sendFonnteMessage } from "@/lib/fonnte";
import { createAdminClient } from "@/lib/supabase/supabaseAdmin";
import { replaceTemplate } from "@/lib/utils";
import { getGajiPokoks } from "@/services/apiGajiPokok";
import { getHonorMakans } from "@/services/apiMakanHonor";
import { getMakanKpas } from "@/services/apiMakanKpa";
import { getTemplateBySlug } from "@/services/apiTemplate";
import { getTransloks } from "@/services/apiTranslok";
import { verifySignatureAppRouter } from "@upstash/qstash/nextjs";
import { NextResponse } from "next/server";

async function handler() {
  console.log("[CRON] Handler dipanggil");

  const supabase = createAdminClient();
  const { data: jobs, error } = await supabase.rpc("claim_due_notifications");

  //
  console.log("[CRON] Hasil claim:", {
    count: jobs?.length ?? 0,
    error: error?.message ?? null,
    //eslint-disable-next-line
    jobs: jobs?.map((job: any) => ({
      id: job.id,
      status: job.status,
      scheduled_at: job.scheduled_at,
    })),
  });

  if (error) {
    console.error("Failed to claim notifications:", error);
    return NextResponse.json(
      { error: "Failed to claim scheduled notifications" },
      { status: 500 },
    );
  }

  const results = [];

  for (const job of jobs ?? []) {
    let failed = 0;
    let accpeted = 0;

    try {
      const employees = await getRecipients(job.recipient_source);
      console.log("[CRON] Recipient sample:", {
        recipientSource: job.recipient_source,
        employee: employees[0],
      });

      const template = await getTemplateBySlug(job.template_slug);
      console.log("[CRON] Template:", {
        type: typeof template,
        value: template,
      });

      for (const employee of employees) {
        try {
          const message = replaceTemplate(template.content, employee);

          const response = await sendFonnteMessage({
            target: employee.whatsapp,
            message,
          });

          if (!response.status) {
            throw new Error(
              response.reason || "Fonnte menolak pengiriman pesan",
            );
          }

          accpeted++;
          // Jeda antar pesan
          await new Promise((resolve) => setTimeout(resolve, 60000));
        } catch (error) {
          failed++;

          console.error("Failed to send notification:", {
            scheduleId: job.id,
            error,
          });
        }
      }

      const status = failed === 0 ? "accepted" : "failed";

      const { error: updateError } = await supabase
        .from("scheduled_notifications")
        .update({
          status,
          completed_at: new Date().toISOString(),
          error_message:
            failed > 0
              ? `${failed} recipient(s) failed; ${accpeted} accepted`
              : null,
        })
        .eq("id", job.id)
        .eq("status", "processing");

      if (updateError) throw updateError;

      results.push({
        id: job.id,
        status,
        accpeted,
        failed,
      });
    } catch (error) {
      console.error("Scheduled notification failed:", {
        scheduleId: job.id,
        error,
      });

      // Catat kegagalan untuk ditinjau atau dicoba ulang
      // menggunakan mekanisme retry yang terkontrol.
      const message = error instanceof Error ? error.message : "Unknown error";

      await supabase
        .from("scheduled_notifications")
        .update({
          status: "failed",
          completed_at: new Date().toISOString(),
          error_message: message.slice(0, 1000),
        })
        .eq("id", job.id)
        .eq("status", "processing");

      results.push({
        id: job.id,
        status: "failed",
      });
    }
  }

  return NextResponse.json({
    success: true,
    processed: results.length,
    results,
  });
}

async function getRecipients(source: string) {
  switch (source) {
    case "gaji-pokok":
      return await getGajiPokoks();
    case "honor-makan":
      return await getHonorMakans();
    case "makan-kpa":
      return await getMakanKpas();
    case "translok":
      return await getTransloks();

    default:
      throw new Error("Sumber penerima tidak tersedia");
  }
}

export const POST = verifySignatureAppRouter(handler);
