"use server";

import { createClient } from "@/lib/supabase/server";
import z from "zod";
import Papa from "papaparse";
import { insertHonorMakanSchema, insertWithLinkSchema } from "@/lib/validator";

// ===============================CREATE HONORMAKAN
export async function createHonorMakan(
  newEmployee:
    | z.infer<typeof insertHonorMakanSchema>
    | z.infer<typeof insertHonorMakanSchema>[],
) {
  const supabase = await createClient();

  console.log(newEmployee);

  const rawEmployee = Array.isArray(newEmployee) ? newEmployee : [newEmployee];

  const { data: employees } = await supabase.from("honor_makan").select("*");

  // check if user is duplicate by whatsapp
  const filteredData = rawEmployee.filter(
    (newEmployee) =>
      !employees?.some(
        (employee) => newEmployee.whatsapp === employee.whatsapp,
      ),
  );

  const { data, error } = await supabase
    .from("honor_makan")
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

// ===============================GETS HONOR MAKAN
export async function getHonorMakans() {
  const supabase = await createClient();

  const { data: honorMakans, error } = await supabase
    .from("honor_makan")
    .select("*")
    .order("nama", { ascending: true });

  if (error) {
    throw new Error("Terjadi kesalahan, Gagal mendapatkan data pegawai");
  }

  return honorMakans;
}

// ==============delete honormakan all
export async function deleteAllHonorMakan() {
  const supabase = await createClient();

  const { data: rows, error: fetchError } = await supabase
    .from("honor_makan")
    .select("id");

  if (fetchError) {
    console.error("Gagal mengambil data:", fetchError.message);
    return;
  }

  if (rows && rows.length > 0) {
    const { error } = await supabase
      .from("honor_makan")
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
export async function importHonorMakanFromGoogleSheet(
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
    satuan_upah: "satuan_upah",
    upah: "upah",
    satuan: "satuan",
    pph_21: "pph_21",
    jumlah: "jumlah",
    total: "total",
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
    .from("honor_makan")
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
