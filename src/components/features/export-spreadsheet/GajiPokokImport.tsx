"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { useCreateGajiPokok } from "@/hooks/gaji-pokok/useCreateGajiPokok";
import { insertGajiPokokSchema } from "@/lib/validator";
import { Sheet } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import * as XLSX from "xlsx";
import z from "zod";

export default function GajiPokokImport() {
  const [data, setData] = useState<z.infer<typeof insertGajiPokokSchema>[]>([]);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  const handleFile = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) return;

    const buffer = await file.arrayBuffer();
    const workbook = XLSX.read(buffer, {
      type: "array",
    });

    const worksheet = workbook.Sheets[workbook.SheetNames[0]];
    const rows = XLSX.utils.sheet_to_json<
      z.infer<typeof insertGajiPokokSchema>
    >(worksheet, {
      defval: "",
    });

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const payload = rows.map((employee: any) => ({
      nama: String(employee.nama || ""),
      whatsapp: String(employee.whatsapp || ""),
      kegiatan: String(employee.kegiatan || ""),
      gaji_pokok: String(employee.gaji_pokok || "0"),
      tunj_istri_suami: String(employee.tunj_isteri_suami || "0"),
      tunj_anak: String(employee.tunj_anak || "0"),
      tunj_umum: String(employee.tunj_umum || "0"),
      tunj_jabatan: String(employee.tunj_jabatan || "0"),
      tunj_beras: String(employee.tunj_beras || "0"),
      tunj_khusus_pajak: String(employee.tunj_khusus_pajak || "0"),
      pembulatan: String(employee.pembulatan || "0"),
      iwp: String(employee.iwp || "0"),
      bpjs: String(employee.bpjs || "0"),
      pjk_penghasilan: String(employee.pjk_penghasilan || "0"),
      gaji_bersih: String(employee.gaji_bersih || "0"),
      gaji_kotor: String(employee.gaji_kotor || "0"),
    }));

    setData(payload);
  };

  // create
  const { mutate: createGajiPokokMutation, isPending: createGajiPokokLoading } =
    useCreateGajiPokok({
      mutationConfig: {
        onError: (error) => {
          toast.error(error.message);
        },
        onSuccess: (data) => {
          toast.success(data.message);
        },
      },
    });

  const handleSubmit = () => {
    createGajiPokokMutation(data);
    setIsModalOpen(false);
  };

  return (
    <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
      <form>
        <DialogTrigger
          render={
            <Button variant="outline">
              <Sheet className="stroke-blue-500" />
              Import Excel
            </Button>
          }
        />
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>Import Excel</DialogTitle>
            <DialogDescription>
              Menambahkan data Pegawai dengan spreadsheet excel
            </DialogDescription>
          </DialogHeader>
          <FieldGroup>
            <Input
              id="input-type-spreadsheet"
              type="file"
              accept=".xlsx,.xls"
              onChange={handleFile}
            />
          </FieldGroup>
          <DialogFooter>
            <Button
              className="w-full"
              disabled={createGajiPokokLoading}
              onClick={handleSubmit}
            >
              {createGajiPokokLoading ? <Spinner /> : "Import"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  );
}
