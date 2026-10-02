import z from "zod";

export const insertGajiPokokSchema = z.object({
  nama: z.string().min(1, "Nama wajib diisi").min(3, "Nama terlalu pendek"),
  whatsapp: z.string().min(1, "Nomor whatsapp wajib diisi"),
  kegiatan: z.string().min(1, "Nama wajib diisi").min(3, "Nama terlalu pendek"),
  gaji_pokok: z.string(),
  tunj_istri_suami: z.string(),
  tunj_anak: z.string(),
  tunj_umum: z.string(),
  tunj_jabatan: z.string(),
  tunj_beras: z.string(),
  tunj_khusus_pajak: z.string(),
  pembulatan: z.string(),
  iwp: z.string(),
  bpjs: z.string(),
  pjk_penghasilan: z.string(),
  gaji_bersih: z.string(),
  gaji_kotor: z.string(),
});

export const insertTemplateSchema = z.object({
  content: z
    .string()
    .min(1, "Template pesan wajib diisi")
    .min(10, "Masukan template yang jelas"),
  slug: z.string().min(1, "Slug wajib diisi"),
});

export const updateTemplateSchema = z.object({
  slug: z.string().min(1, "Id wajib diisi"),
  content: z
    .string()
    .min(1, "Template pesan wajib diisi")
    .min(10, "Masukan template yang jelas"),
});

export const loginFormSchema = z.object({
  email: z.email("Email tidak valid").min(1, "Email Wajib diisi"),
  password: z.string().min(1, "password wajib diisi"),
});
