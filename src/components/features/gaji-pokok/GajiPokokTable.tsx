"use client";

import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Spinner } from "@/components/ui/spinner";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useGajiPokoks } from "@/hooks/gaji-pokok/useGajiPokoks";
import { GajiPokok } from "@/types";

const koloms = [
  "nama",
  "whatsapp",
  "kegiatan",
  "gaji_pokok",
  "tunj_istri_suami",
  "tunj_anak",
  "tunj_umum",
  "tunj_jabatan",
  "tunj_beras",
  "tunj_khusus_pajak",
  "pembulatan",
  "iwp",
  "bpjs",
  "pjk_penghasilan",
  "gaji_bersih",
  "gaji_kotor",
];

export default function GajiPokokTable() {
  const { data: gajiPokoks, isLoading: fetchGajiPokoksLoading } =
    useGajiPokoks();

  if (fetchGajiPokoksLoading) {
    return (
      <div className="mx-auto mt-16">
        <Spinner />
      </div>
    );
  }

  return (
    <ScrollArea className="w-[83vw] mx-auto rounded-md border whitespace-nowrap">
      <Table className="rounded-t-lg overflow-hidden ">
        <TableCaption className="mb-4">
          <p className="italic">
            List Gaji Pokok & Tukin Pegawai BPS Muara Enim
          </p>
          <p>
            PENTING** Nama kolom table pada spreadsheet harus sama dengan nama
            kolom berikut:
          </p>

          <div className="w-full flex justify-center gap-1 mt-1">
            {koloms.map((kolom) => (
              <Badge variant="outline" key={kolom}>
                {kolom}
              </Badge>
            ))}
          </div>
        </TableCaption>
        <TableHeader className="bg-indigo-100">
          <TableRow className="*:font-semibold">
            <TableHead className="px-6">No</TableHead>
            <TableHead className="px-6">Nama</TableHead>
            <TableHead className="px-6">WhatsApp</TableHead>
            <TableHead className="px-6">Kegiatan</TableHead>
            <TableHead className="px-6">Gaji Pokok</TableHead>
            <TableHead className="px-6">Tunjangan Istri/Suami</TableHead>
            <TableHead className="px-6">Tunjangan Anak</TableHead>
            <TableHead className="px-6">Tunjangan Umum</TableHead>
            <TableHead className="px-6">Tunjangan Jabatan</TableHead>
            <TableHead className="px-6">Tunjangan Beras</TableHead>
            <TableHead className="px-6">Tunjangan Khusus Pajak</TableHead>
            <TableHead className="px-6">Pembulatan</TableHead>
            <TableHead className="px-6">IWP</TableHead>
            <TableHead className="px-6">BPJS</TableHead>
            <TableHead className="px-6">Pajak Penghasilan</TableHead>
            <TableHead className="px-6">Gaji Bersih</TableHead>
            <TableHead className="px-6">Gaji Kotor</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody className="border-x border-b">
          {gajiPokoks?.map((pokok: GajiPokok, index) => (
            <TableRow key={pokok.id}>
              <TableCell className="px-6">{index + 1}</TableCell>
              <TableCell className="px-6">{pokok.nama}</TableCell>
              <TableCell className="px-6">{pokok.whatsapp}</TableCell>
              <TableCell className="px-6">{pokok.kegiatan}</TableCell>
              <TableCell className="px-6">{pokok.gaji_pokok}</TableCell>
              <TableCell className="px-6">{pokok.tunj_istri_suami}</TableCell>
              <TableCell className="px-6">{pokok.tunj_anak}</TableCell>
              <TableCell className="px-6">{pokok.tunj_umum}</TableCell>
              <TableCell className="px-6">{pokok.tunj_jabatan}</TableCell>
              <TableCell className="px-6">{pokok.tunj_beras}</TableCell>
              <TableCell className="px-6">{pokok.tunj_khusus_pajak}</TableCell>
              <TableCell className="px-6">{pokok.pembulatan}</TableCell>
              <TableCell className="px-6">{pokok.iwp}</TableCell>
              <TableCell className="px-6">{pokok.bpjs}</TableCell>
              <TableCell className="px-6">{pokok.pjk_penghasilan}</TableCell>
              <TableCell className="px-6">{pokok.gaji_bersih}</TableCell>
              <TableCell className="px-6">{pokok.gaji_kotor}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </ScrollArea>
  );
}
