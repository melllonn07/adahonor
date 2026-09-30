"use server";

import { createClient } from "@/lib/supabase/server";
import { loginFormSchema } from "@/lib/validator";
import z from "zod";

// =======================================LOGIN
export async function login({
  email,
  password,
}: z.infer<typeof loginFormSchema>) {
  const supabase = await createClient();

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    return { error: error.message };
  }

  return { user: data.user, session: data.session };
}

// ==========================================LOGOUT
export async function logout() {
  const supabase = await createClient();
  const { error } = await supabase.auth.signOut();

  if (error) {
    return { error: error.message };
  }
}
