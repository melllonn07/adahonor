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
import { useCreateTranslok } from "@/hooks/translok/useCreateTranslok";
import { insertTranslokSchema } from "@/lib/validator";
import { Sheet } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import * as XLSX from "xlsx";
import z from "zod";

export default function TranslokImport() {
  const [data, setData] = useState<z.infer<typeof insertTranslokSchema>[]>([]);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  const handleFile = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) return;

    const buffer = await file.arrayBuffer();
    const workbook = XLSX.read(buffer, {
      type: "array",
    });

    const worksheet = workbook.Sheets[workbook.SheetNames[0]];
    const rows = XLSX.utils.sheet_to_json<z.infer<typeof insertTranslokSchema>>(
      worksheet,
      {
        defval: "",
      },
    );

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const payload = rows.map((employee: any) => ({
      nama: String(employee.nama || ""),
      whatsapp: String(employee.whatsapp || ""),
      kegiatan: String(employee.kegiatan || ""),
      uang_harian: String(employee.uang_harian || "0"),
      transport: String(employee.transport || "0"),
      penginapan: String(employee.penginapan || "0"),
      total: String(employee.total || "0"),
    }));

    setData(payload);
  };

  // create
  const { mutate: createTranslokMutation, isPending: createTranslokLoading } =
    useCreateTranslok({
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
    createTranslokMutation(data);
    setIsModalOpen(false);
  };

  return (
    <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
      <form>
        <DialogTrigger
          render={
            <Button variant="default">
              <Sheet className="stroke-blue-50" />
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
              disabled={createTranslokLoading}
              onClick={handleSubmit}>
              {createTranslokLoading ? <Spinner /> : "Import"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  );
}
