export { cn } from "cn";

// =====================================FUNCTION: untuk replace "{{}}" pada pesan template
export function replaceTemplate(
  template: string,
  data: Record<string, unknown>,
) {
  return template.replace(/{{\s*([^}]+?)\s*}}/g, (_, key: string) => {
    const value = data[key.trim()];

    if (value === null || value === undefined) {
      return "";
    }

    return String(value);
  });
}

// =====================================TEMPLATE: gaji pokok
export const templateGajiPokokVariables = [
  { label: "Nama", value: "{{nama}}" },
  { label: "Whatsapp", value: "{{whatsapp}}" },
  { label: "Kegiatan", value: "{{kegiatan}}" },
  { label: "Tunjangan istri/suami", value: "{{tunj_istri_suami}}" },
  { label: "Tunjangan anak", value: "{{tunj_anak}}" },
  { label: "Tunjangan umum", value: "{{tunj_umum}}" },
  { label: "Tunjangan jabatan", value: "{{tunj_jabatan}}" },
  { label: "Tunjangan beras", value: "{{tunj_beras}}" },
  { label: "Tunjangan khusus pajak", value: "{{tunj_khusus_pajak}}" },
  { label: "pembulatan", value: "{{pembulatan}}" },
  { label: "IWP", value: "{{iwp}}" },
  { label: "BPJS", value: "{{bpjs}}" },
  { label: "Pajak Penghasilan", value: "{{pjk_penghasilan}}" },
  { label: "Gaji Pokok", value: "{{gaji_pokok}}" },
  { label: "Gaji Bersih", value: "{{gaji_bersih}}" },
  { label: "Gaji Kotor", value: "{{gaji_kotor}}" },
];

export const templateTranslokVariables = [
  { label: "Nama", value: "{{nama}}" },
  { label: "Whatsapp", value: "{{whatsapp}}" },
  { label: "Kegiatan", value: "{{kegiatan}}" },
  { label: "Uang Harian", value: "{{uang_harian}}" },
  { label: "Transport", value: "{{transport}}" },
  { label: "Penginapan", value: "{{penginapan}}" },
  { label: "Total", value: "{{total}}" },
];

export const templateMakanKpaVariables = [
  { label: "Nama", value: "{{nama}}" },
  { label: "Whatsapp", value: "{{whatsapp}}" },
  { label: "Kegiatan", value: "{{kegiatan}}" },
  { label: "Kehadiran", value: "{{kehadiran}}" },
  { label: "Tarif", value: "{{tarif}}" },
  { label: "Jumlah", value: "{{jumlah}}" },
  { label: "PPH", value: "{{pph}}" },
  { label: "Total", value: "{{total}}" },
  { label: "Uang Makan", value: "{{uang_makan}}" },
];

export const templateHonorMakanVariables = [
  { label: "Nama", value: "{{nama}}" },
  { label: "Whatsapp", value: "{{whatsapp}}" },
  { label: "Kegiatan", value: "{{kegiatan}}" },
  { label: "Satuan Upah", value: "{{satuan_upah}}" },
  { label: "Upah", value: "{{upah}}" },
  { label: "Satuan", value: "{{satuan}}" },
  { label: "Jumlah", value: "{{jumlah}}" },
  { label: "PPH 21", value: "{{pph_21}}" },
  { label: "Total", value: "{{total}}" },
];

// date formatter

export function dateFormatter(date: string) {
  const formattedDate = new Date(date).toLocaleString("id-ID", {
    timeZone: "Asia/Jakarta",
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  });

  return formattedDate;
}

export const NOTIFICATION_SOURCE_LABELS: Record<string, string> = {
  "gaji-pokok": "Gaji Pokok & Tukin",
  translok: "Translok",
  "makan-kpa": "Uang Makan",
  "honor-makan": "Uang Honor",
};

export const FONNTE_TO_NOTIFICATION_SOURCE: Record<string, string> = {
  gaji_tukin: "gaji-pokok",
  translok: "translok",
  makan_kpa: "makan-kpa",
  honor_makan: "honor-makan",
};

export function isDirectNotification(notification: {
  scheduled_at?: string | null;
  started_at?: string | null;
}) {
  if (!notification.scheduled_at || !notification.started_at) {
    return false;
  }

  return (
    new Date(notification.scheduled_at).getTime() ===
    new Date(notification.started_at).getTime()
  );
}
