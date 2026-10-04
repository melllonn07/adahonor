"use server";

import { createClient } from "@/lib/supabase/server";
import { insertGajiPokokSchema, insertWithLinkSchema } from "@/lib/validator";
import { GajiPokok } from "@/types";
import Papa from "papaparse";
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

  const { data: gajiPokoks, error } = await supabase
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

  const { data: gajiPokok, error } = await supabase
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

// ==============delete gajitukin all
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

// ===============================IMPORT GAJI POKOK DARI GOOGLE SHEET
export async function importGajiPokokFromGoogleSheet(
  insertedUrl: z.infer<typeof insertWithLinkSchema>,
) {
  const { url } = insertedUrl;

  if (!url || typeof url !== "string") {
    throw new Error("Spreadsheet URL wajib diisi");
  }

  //function untuk ekstrack url spreadsheet
  function extractSpreadsheetInfo(url: string) {
    const match = url.match(
      /docs\.google\.com\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/,
    );

    if (!match) {
      return null;
    }

    const spreadsheetId = match[1];

    const gidMatch = url.match(/[#?&]gid=([0-9]+)/);
    const gid = gidMatch?.[1];

    return {
      spreadsheetId,
      gid,
    };
  }

  const spreadsheet = extractSpreadsheetInfo(url);

  if (!spreadsheet) {
    throw new Error("URL Google Spreadsheet tidak valid");
  }

  const { spreadsheetId, gid } = spreadsheet;

  if (!gid) {
    throw new Error(
      "URL harus mengandung gid. Silakan buka sheet yang ingin diimport lalu copy URL-nya.",
    );
  }

  const csvUrl =
    `https://docs.google.com/spreadsheets/d/${spreadsheetId}/export` +
    `?format=csv&gid=${gid}`;

  console.log("Spreadsheet ID:", spreadsheetId);
  console.log("GID:", gid);
  console.log("CSV URL:", csvUrl);

  const response = await fetch(csvUrl, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(
      "Spreadsheet tidak dapat diakses. Pastikan spreadsheet dapat dilihat oleh Anyone with the link.",
    );
  }

  const csv = await response.text();

  const parsed = Papa.parse<Record<string, string>>(csv, {
    header: true,
    skipEmptyLines: true,
    transformHeader: (header) => header.trim(),
  });

  if (parsed.errors.length > 0) {
    console.error("PapaParse error:", parsed.errors);

    throw new Error("Gagal membaca data spreadsheet");
  }

  const rows = parsed.data;

  // Hanya ambil data yang memiliki WhatsApp
  const validRows = rows.filter((row) => {
    return row.whatsapp?.trim() !== "";
  });

  if (validRows.length === 0) {
    throw new Error("Sheet tidak memiliki data yang valid");
  }

  const columnMapping: Record<string, string> = {
    whatsapp: "whatsapp",
    nama: "nama",
    kegiatan: "kegiatan",
    gaji_pokok: "gaji_pokok",
    tunj_isteri_suami: "tunj_istri_suami",
    tunj_anak: "tunj_anak",
    tunj_umum: "tunj_umum",
    tunj_jabatan: "tunj_jabatan",
    tunj_beras: "tunj_beras",
    tunj_khusus_pajak: "tunj_khusus_pajak",
    pembulatan: "pembulatan",
    iwp: "iwp",
    bpjs: "bpjs",
    pjk_penghasilan: "pjk_penghasilan",
    gaji_Bersih: "gaji_bersih",
    gaji_kotor: "gaji_kotor",
  };

  const cleanedRows = validRows.map((row) => {
    const cleaned: Record<string, string> = {};

    Object.entries(row).forEach(([key, value]) => {
      const cleanKey = columnMapping[key.trim()];

      if (!cleanKey) {
        return;
      }

      cleaned[cleanKey] = value?.trim() ?? "";
    });

    return cleaned;
  });

  const supabase = await createClient();

  const { data, error } = await supabase
    .from("gaji_tukin")
    .insert(cleanedRows)
    .select();

  if (error) {
    console.error("Supabase error:", error);

    throw new Error("Terjadi kesalahan, gagal menyimpan data ke database");
  }

  return {
    success: true,
    message: `${data.length} data berhasil diimport`,
    count: data.length,
    data,
  };
}
