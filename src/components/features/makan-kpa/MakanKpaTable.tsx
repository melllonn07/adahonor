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
import { useMakanKpas } from "@/hooks/makan-kpa/useMakanKpas";
import { MakanKpa } from "@/types";

const koloms = [
  "nama",
  "whatsapp",
  "kegiatan",
  "kehadiran",
  "tarif",
  "jumlah",
  "pph",
  "total",
  "uang_makan",
];

export default function MakanKpaTable() {
  const { data: makanKpas, isLoading: fetchMakanKpasLoading } = useMakanKpas();

  if (fetchMakanKpasLoading) {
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
            List Uang Makan & Honor KPA Pegawai BPS Muara Enim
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
            <TableHead className="px-6">Kehadiran</TableHead>
            <TableHead className="px-6">Tarif</TableHead>
            <TableHead className="px-6">Jumlah</TableHead>
            <TableHead className="px-6">PPH</TableHead>
            <TableHead className="px-6">Total</TableHead>
            <TableHead className="px-6">Uang Makan</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody className="border-x border-b">
          {makanKpas?.map((makanKpa: MakanKpa, index) => (
            <TableRow key={makanKpa.id}>
              <TableCell className="px-6">{index + 1}</TableCell>
              <TableCell className="px-6">{makanKpa.nama}</TableCell>
              <TableCell className="px-6">{makanKpa.whatsapp}</TableCell>
              <TableCell className="px-6">{makanKpa.kegiatan}</TableCell>
              <TableCell className="px-6">{makanKpa.kehadiran}</TableCell>
              <TableCell className="px-6">{makanKpa.tarif}</TableCell>
              <TableCell className="px-6">{makanKpa.jumlah}</TableCell>
              <TableCell className="px-6">{makanKpa.pph}</TableCell>
              <TableCell className="px-6">{makanKpa.total}</TableCell>
              <TableCell className="px-6">{makanKpa.uang_makan}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </ScrollArea>
  );
}
