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
