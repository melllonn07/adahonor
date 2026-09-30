"use server";

import { createClient } from "@/lib/supabase/server";
import { insertTemplateSchema, updateTemplateSchema } from "@/lib/validator";
import z from "zod";

// ==============create template
export async function createTemplate(
  content: z.infer<typeof insertTemplateSchema>,
) {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("message_template")
    .insert(content)
    .select();

  if (error) {
    console.error(error.message);
    throw new Error("Terjadi kesalahan, Gagal memperbarui template");
  }

  return data;
}

// ==============get template by id
export async function getTemplate() {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("message_template")
    .select("*")
    .limit(1)
    .single();

  if (error) {
    throw new Error("Terjadi kesalahan, Gagal mendapatkan template");
  }

  return data;
}

// ==============edit template

export async function updateTemplate(
  newTemplate: z.infer<typeof updateTemplateSchema>,
) {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("message_template")
    .update(newTemplate)
    .eq("id", newTemplate.id)
    .select();

  if (error) {
    throw new Error("Terjadi kesalahan, Gagal memperbarui template");
  }

  return data;
}
