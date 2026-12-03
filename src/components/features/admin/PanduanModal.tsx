"use client";

import { BookOpen, Lightbulb } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const GUIDE_STEPS = [
  {
    number: 1,
    title: "Import Data",
    items: [
      "Upload file Excel atau Spreadsheet",
      "Pastikan nama kolom sesuai format",
    ],
  },
  {
    number: 2,
    title: "Atur Template Pesan",
    items: [
      "Sesuaikan isi pesan",
      <>
        Gunakan variabel seperti{" "}
        <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs text-foreground">
          {"{{nama}}"}
        </code>
      </>,
    ],
  },
  {
    number: 3,
    title: "Kirim atau Jadwalkan",
    items: ["Kirim langsung", "Atau buat penjadwalan"],
  },
];

export function PanduanModal() {
  return (
    <Dialog>
      <DialogTrigger
        render={
          <Button variant="outline" className="h-9 gap-2 px-3">
            <BookOpen className="size-4" />
            Panduan
          </Button>
        }
      />
      <DialogContent className="sm:max-w-md">
        <DialogHeader className="border-b pb-3">
          <DialogTitle className="flex items-center gap-2">
            <BookOpen className="size-4 text-primary" />
            Panduan Penggunaan
          </DialogTitle>
          <DialogDescription>
            Ikuti langkah berikut untuk mengirim notifikasi kepada pegawai.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-1">
          <ol className="space-y-3.5">
            {GUIDE_STEPS.map((step) => (
              <li key={step.number} className="flex items-start gap-3">
                <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                  {step.number}
                </span>
                <div className="space-y-1">
                  <p className="text-sm font-medium leading-none">
                    {step.title}
                  </p>
                  <ul className="list-disc space-y-0.5 pl-4 text-xs text-muted-foreground">
                    {step.items.map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>

          <div className="flex items-start gap-2.5 rounded-lg border border-amber-200 bg-amber-50/70 p-3 text-xs text-amber-950 dark:border-amber-900/50 dark:bg-amber-950/30 dark:text-amber-100">
            <Lightbulb className="mt-0.5 size-4 shrink-0 text-amber-500" />
            <div className="space-y-0.5">
              <p className="font-semibold">Tips</p>
              <p className="leading-relaxed text-amber-900/90 dark:text-amber-100/80">
                Jika import gagal, cek kembali nama kolom pada file
                Excel/Spreadsheet.
              </p>
            </div>
          </div>
        </div>

        <DialogFooter>
          <DialogClose render={<Button type="button">Mengerti</Button>} />
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
