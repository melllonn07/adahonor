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
    .select("*")
    .order("scheduled_at", { ascending: false });

  if (error) {
    throw new Error("Terjadi kesalahan, Gagal mendapatkan data notifikasi");
  }

  return scheduled_notifications;
}

//==================================================== delete
export async function deleteNotification(id: string) {
  try {
    if (!id) {
      return {
        success: false as const,
        error: "ID jadwal tidak valid",
      };
    }

    const supabase = await createClient();

    const { data, error } = await supabase
      .from("scheduled_notifications")
      .delete()
      .eq("id", id);

    if (error) {
      console.error("Delete notification error:", error);

      return {
        success: false as const,
        error: "Gagal menghapus jadwal notifikasi",
      };
    }

    if (!data) {
      return {
        success: false as const,
        error: "Jadwal tidak ditemukan atau sudah mulai diproses",
      };
    }

    return {
      success: true as const,
      message: "Jadwal notifikasi berhasil dihapus",
    };
  } catch (error) {
    console.error("Delete notification:", error);

    return {
      success: false as const,
      error: "Terjadi kesalahan saat menghapus jadwal",
    };
  }
}
