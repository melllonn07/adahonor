"use client";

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
    <Table className="rounded-t-lg overflow-hidden">
      <TableCaption className="italic">
        List Gaji Pokok & Tukin Pegawai BPS Muara Enim
      </TableCaption>
      <TableHeader className="bg-indigo-100">
        <TableRow className="*:font-semibold">
          <TableHead>No</TableHead>
          <TableHead>Nama</TableHead>
          <TableHead>WhatsApp</TableHead>
          <TableHead>Kegiatan</TableHead>
          <TableHead>Gaji Pokok</TableHead>
          <TableHead>T. Istri/Suami</TableHead>
          <TableHead>T. Anak</TableHead>
          <TableHead>T. Umum</TableHead>
          <TableHead>T. Jabatan</TableHead>
          <TableHead>T. Beras</TableHead>
          <TableHead>T. Khusus Pajak</TableHead>
          <TableHead>Pembulatan</TableHead>
          <TableHead>IWP</TableHead>
          <TableHead>BPJS</TableHead>
          <TableHead>P. Penghasilan</TableHead>
          <TableHead>Gaji Bersih</TableHead>
          <TableHead>Gaji Kotor</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody className="border-x border-b">
        {gajiPokoks?.map((pokok: GajiPokok, index) => (
          <TableRow key={pokok.id}>
            <TableCell>{index + 1}</TableCell>
            <TableCell>{pokok.nama}</TableCell>
            <TableCell>{pokok.whatsapp}</TableCell>
            <TableCell>{pokok.kegiatan}</TableCell>
            <TableCell>{pokok.gaji_pokok}</TableCell>
            <TableCell>{pokok.tunj_istri_suami}</TableCell>
            <TableCell>{pokok.tunj_anak}</TableCell>
            <TableCell>{pokok.tunj_umum}</TableCell>
            <TableCell>{pokok.tunj_jabatan}</TableCell>
            <TableCell>{pokok.tunj_beras}</TableCell>
            <TableCell>{pokok.tunj_khusus_pajak}</TableCell>
            <TableCell>{pokok.pembulatan}</TableCell>
            <TableCell>{pokok.iwp}</TableCell>
            <TableCell>{pokok.bpjs}</TableCell>
            <TableCell>{pokok.pjk_penghasilan}</TableCell>
            <TableCell>{pokok.gaji_bersih}</TableCell>
            <TableCell>{pokok.gaji_kotor}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
