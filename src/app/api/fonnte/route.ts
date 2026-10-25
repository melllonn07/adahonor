import { NextResponse } from "next/server";
import { sendFonnteMessage } from "@/lib/fonnte";
import { getGajiPokoks } from "@/services/apiGajiPokok";
import { getTemplateBySlug } from "@/services/apiTemplate";
import { replaceTemplate } from "@/lib/utils";
import { getTransloks } from "@/services/apiTranslok";
import { getMakanKpas } from "@/services/apiMakanKpa";
import { getHonorMakans } from "@/services/apiMakanHonor";

export async function POST(req: Request) {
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

    const { content: template } = await getTemplateBySlug(templateName);

    const results = [];

    for (const employee of employees) {
      try {
        // TODO: GANTI KE TEMPLATE
        const message = replaceTemplate(template, employee);

        const result = await sendFonnteMessage({
          target: employee.whatsapp,
          message,
        });

        console.log("FONNTE RESPONSE:", result);

        results.push({
          employeeId: employee.id,
          name: employee.nama,
          phone: employee.whatsapp,
          success: result.status,
          reason: result.reason,
        });

        // Jeda antar pesan
        await new Promise((resolve) => setTimeout(resolve, 60000));
      } catch (error) {
        results.push({
          employeeId: employee.id,
          name: employee.nama,
          phone: employee.whatsapp,
          success: false,
          reason: error instanceof Error ? error.message : "Unknown error",
        });
      }
    }

    const success = results.filter((item) => item.success).length;
    const failed = results.filter((item) => !item.success).length;

    return NextResponse.json({
      success: true,
      total: results.length,
      sent: success,
      failed,
      results,
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error:
          error instanceof Error ? error.message : "Gagal mengirim notifikasi",
      },
      { status: 500 },
    );
  }
}
