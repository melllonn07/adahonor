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
import { useHonorMakans } from "@/hooks/honor-makan/useHonorMakans";
import { HonorMakan } from "@/types";

const koloms = [
  "nama",
  "whatsapp",
  "kegiatan",
  "satua_upah",
  "upah",
  "satuan",
  "jumlah",
  "pph_21",
  "total",
];

export default function HonorMakanTable() {
  const { data: honorMakans, isLoading: fetchHonorMakansLoading } =
    useHonorMakans();

  if (fetchHonorMakansLoading) {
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
          <p className="italic">List Honor Makan Pegawai BPS Muara Enim</p>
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
            <TableHead className="px-6">Satuan Upah</TableHead>
            <TableHead className="px-6">Upah</TableHead>
            <TableHead className="px-6">Satuan</TableHead>
            <TableHead className="px-6">Jumlah</TableHead>
            <TableHead className="px-6">PPH 21</TableHead>
            <TableHead className="px-6">Total</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody className="border-x border-b">
          {honorMakans?.map((honorMakan: HonorMakan, index) => (
            <TableRow key={honorMakan.id}>
              <TableCell className="px-6">{index + 1}</TableCell>
              <TableCell className="px-6">{honorMakan.nama}</TableCell>
              <TableCell className="px-6">{honorMakan.whatsapp}</TableCell>
              <TableCell className="px-6">{honorMakan.kegiatan}</TableCell>
              <TableCell className="px-6">{honorMakan.satuan_upah}</TableCell>
              <TableCell className="px-6">{honorMakan.upah}</TableCell>
              <TableCell className="px-6">{honorMakan.satuan}</TableCell>
              <TableCell className="px-6">{honorMakan.jumlah}</TableCell>
              <TableCell className="px-6">{honorMakan.pph_21}</TableCell>
              <TableCell className="px-6">{honorMakan.total}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </ScrollArea>
  );
}
