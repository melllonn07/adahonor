"use server";

import { createClient } from "@/lib/supabase/server";
import { insertGajiPokokSchema } from "@/lib/validator";
import z from "zod";

// ===============================CREATE GAJI POKOK
export async function createGajiPokok(
  newEmployee:
    | z.infer<typeof insertGajiPokokSchema>
    | z.infer<typeof insertGajiPokokSchema>[],
) {
  const supabase = await createClient();

  console.log(newEmployee);

  const rawEmployee = Array.isArray(newEmployee) ? newEmployee : [newEmployee];

  const { data: employees } = await supabase.from("gaji_tukin").select("*");

  // check if user is duplicate by whatsapp
  const filteredData = rawEmployee.filter(
    (newEmployee) =>
      !employees?.some(
        (employee) => newEmployee.whatsapp === employee.whatsapp,
      ),
  );

  const { data, error } = await supabase
    .from("gaji_tukin")
    .insert(filteredData)
    .select();

  if (error) {
    throw new Error("Terjadi kesalahan, Gagal menambahkan data pegawai");
  }

  return {
    success: true,
    message: `${filteredData.length} data baru ditambahkan`,
  };
}

// ===============================GETS GAJI POKOK
export async function getGajiPokoks() {
  const supabase = await createClient();

  let { data: gajiPokoks, error } = await supabase
    .from("gaji_tukin")
    .select("*")
    .order("nama", { ascending: true });

  if (error) {
    throw new Error("Terjadi kesalahan, Gagal mendapatkan data pegawai");
  }

  return gajiPokoks;
}
