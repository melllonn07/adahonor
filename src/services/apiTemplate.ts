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
    .from("message_templates")
    .insert(content)
    .select();

  if (error) {
    console.error(error.message);
    throw new Error("Terjadi kesalahan, Gagal membuat template");
  }

  return data;
}

// ==============get templates
export async function getTemplates() {
  const supabase = await createClient();

  const { data, error } = await supabase.from("message_templates").select("*");

  if (error) {
    throw new Error("Terjadi kesalahan, Gagal mendapatkan template");
  }

  return data;
}

// ==============get template by slug
export async function getTemplateBySlug(slug: string) {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("message_templates")
    .select("*")
    .eq("slug", slug)
    .single();

  if (!data) {
    return null;
  }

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
    .from("message_templates")
    .update(newTemplate)
    .eq("slug", newTemplate.slug)
    .select();

  if (error) {
    throw new Error("Terjadi kesalahan, Gagal memperbarui template");
  }

  return data;
}
