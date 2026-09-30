import z from "zod";

export const insertEmployeeSchema = z.object({
  name: z.string().min(1, "Nama wajib diisi").min(3, "Nama terlalu pendek"),
  position: z.string().min(1, "Posisi wajib diisi"),
  isActive: z.boolean(),
  email: z.string().min(1, "Email wajib diisi"),
  whatsapp: z.string().min(1, "Nomor whatsapp wajib diisi"),
});

export const insertTemplateSchema = z.object({
  content: z
    .string()
    .min(1, "Template pesan wajib diisi")
    .min(10, "Masukan template yang jelas"),
});

export const updateTemplateSchema = z.object({
  id: z.string().min(1, "Id wajib diisi"),
  content: z
    .string()
    .min(1, "Template pesan wajib diisi")
    .min(10, "Masukan template yang jelas"),
});

export const loginFormSchema = z.object({
  email: z.email("Email tidak valid").min(1, "Email Wajib diisi"),
  password: z.string().min(1, "password wajib diisi"),
});
