"use server";

import { createClient } from "@/lib/supabase/server";
import { insertNotificationSchema } from "@/lib/validator";
import z from "zod";

//==================================================== create
export async function createNotification(
  newNotification: z.infer<typeof insertNotificationSchema>,
) {
  try {
    const parsed = insertNotificationSchema.safeParse(newNotification);

    if (!parsed.success) {
      return {
        success: false as const,
        error: "Data jadwal tidak valid",
        details: parsed.error.flatten(),
      };
    }

    const { templateSlug, scheduledAt, recipientSource } = parsed.data;

    // Interpretasikan waktu form sebagai WIB (UTC+7).
    const scheduledDate = new Date(`${scheduledAt}:00+07:00`);

    if (
      Number.isNaN(scheduledDate.getTime()) ||
      scheduledDate.getTime() <= Date.now()
    ) {
      return {
        success: false as const,
        error: "Waktu jadwal harus berada di masa depan",
      };
    }

    const supabase = await createClient();

    const { data, error } = await supabase
      .from("scheduled_notifications")
      .insert({
        template_slug: templateSlug,
        scheduled_at: scheduledDate.toISOString(),
        recipient_source: recipientSource,
      })
      .select()
      .single();

    if (error) {
      console.error("Supabase insert error:", error);

      return {
        success: false as const,
        error: "Gagal menyimpan jadwal notifikasi",
      };
    }

    return {
      success: true as const,
      message: "Jadwal notifikasi berhasil dibuat",
      data,
    };
  } catch (error) {
    console.error("Create scheduled notification:", error);

    return {
      success: false as const,
      error: "Terjadi kesalahan saat membuat jadwal notifikasi",
    };
  }
}

//==================================================== get all
export async function getNotifications() {
  const supabase = await createClient();

  const { data: scheduled_notifications, error } = await supabase
    .from("scheduled_notifications")
    .select("*");

  if (error) {
    throw new Error("Terjadi kesalahan, Gagal mendapatkan data notifikasi");
  }

  return scheduled_notifications;
}
