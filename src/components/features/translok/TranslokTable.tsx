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
import { useTransloks } from "@/hooks/translok/useTransloks";
import { Translok } from "@/types";

const koloms = [
  "nama",
  "whatsapp",
  "kegiatan",
  "uang_harian",
  "transport",
  "penginapan",
  "total",
];

export default function TranslokTable() {
  const { data: transloks, isLoading: fetchTransloksLoading } = useTransloks();

  if (fetchTransloksLoading) {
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
          <p className="italic">List Translok Pegawai BPS Muara Enim</p>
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
            <TableHead className="px-6">Uang Harian</TableHead>
            <TableHead className="px-6">Transport</TableHead>
            <TableHead className="px-6">Penginapan</TableHead>
            <TableHead className="px-6">Total</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody className="border-x border-b">
          {transloks?.map((translok: Translok, index) => (
            <TableRow key={translok.id}>
              <TableCell className="px-6">{index + 1}</TableCell>
              <TableCell className="px-6">{translok.nama}</TableCell>
              <TableCell className="px-6">{translok.whatsapp}</TableCell>
              <TableCell className="px-6">{translok.kegiatan}</TableCell>
              <TableCell className="px-6">{translok.uang_harian}</TableCell>
              <TableCell className="px-6">{translok.transport}</TableCell>
              <TableCell className="px-6">{translok.penginapan}</TableCell>
              <TableCell className="px-6">{translok.total}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </ScrollArea>
  );
}
