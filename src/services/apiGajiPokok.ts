"use server";

import { createClient } from "@/lib/supabase/server";
import { insertGajiPokokSchema } from "@/lib/validator";
import { GajiPokok } from "@/types";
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

// ==============get gaji Pokok by id
export async function getGajiPokokById(id: string) {
  const supabase = await createClient();

  let { data: gajiPokok, error } = await supabase
    .from("gaji_tukin")
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    throw new Error("Terjadi kesalahan, Gagal mendapatkan data pegawai");
  }

  return gajiPokok;
}

// ==============update employee by id
export async function updateEmployeeById(newData: GajiPokok) {
  const supabase = await createClient();

  // get user old data
  const { data: gajiPokok } = await supabase
    .from("gaji_tukin")
    .select("*")
    .eq("id", newData.id)
    .single();

  if (gajiPokok.whatsapp !== newData.whatsapp) {
    const { data: employees } = await supabase.from("gaji_tukin").select("*");
    const isWhatsappExist = employees?.some(
      (employee) => employee.whatsapp === newData.whatsapp,
    );

    if (isWhatsappExist)
      throw new Error("Gagal merubah data, Email sudah digunakan");
  }

  const { data, error } = await supabase
    .from("gaji_tukin")
    .update(newData)
    .eq("id", newData.id)
    .select();

  if (error) {
    throw new Error("Terjadi kesalahan, Gagal mendapatkan data pegawai");
  }

  return data;
}

// ==============delete gajitukin by id
export async function deleteGajitukin(id: string) {
  const supabase = await createClient();

  const { error } = await supabase.from("gaji_tukin").delete().eq("id", id);

  if (error) {
    throw new Error("Terjadi kesalahan, Gagal mendapatkan data pegawai");
  }

  return;
}

// ==============delete gajitukin by id
export async function deleteAllGajitukin() {
  const supabase = await createClient();

  const { data: rows, error: fetchError } = await supabase
    .from("gaji_tukin")
    .select("id");

  if (fetchError) {
    console.error("Gagal mengambil data:", fetchError.message);
    return;
  }

  if (rows && rows.length > 0) {
    const { error } = await supabase
      .from("gaji_tukin")
      .delete()
      .in(
        "id",
        rows.map((row) => row.id),
      );

    if (error) {
      console.error("Gagal menghapus data:", error.message);
    } else {
      console.log("Semua data berhasil dihapus");
    }
  }

  return;
}
