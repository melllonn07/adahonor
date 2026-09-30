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
import { useCreateEmployee } from "@/hooks/employee/useCreateEmployee";
import { insertEmployeeSchema } from "@/lib/validator";
import { Sheet } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import * as XLSX from "xlsx";
import z from "zod";

export default function EmployeeImport() {
  const [data, setData] = useState<z.infer<typeof insertEmployeeSchema>[]>([]);

  const handleFile = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) return;

    const buffer = await file.arrayBuffer();
    const workbook = XLSX.read(buffer, {
      type: "array",
    });

    const worksheet = workbook.Sheets[workbook.SheetNames[0]];
    const rows = XLSX.utils.sheet_to_json<z.infer<typeof insertEmployeeSchema>>(
      worksheet,
      {
        defval: "",
      },
    );

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const payload = rows.map((employee: any) => ({
      name: String(
        employee.name || employee.Name || employee.nama || employee.Nama || "",
      ),
      position: String(
        employee.position ||
          employee.Position ||
          employee.posisi ||
          employee.Posisi ||
          "",
      ),
      isActive: Boolean(
        employee.isActive || employee.status || employee.Status || false,
      ),
      email: String(employee.email || employee.Email || ""),
      whatsapp: String(
        employee.whatsapp || employee.Whatsapp || employee.WhatsApp || "",
      ),
    }));

    setData(payload);
  };

  // create
  const { mutate: createEmployeeMutation, isPending: createEmployeeLoading } =
    useCreateEmployee({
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
    createEmployeeMutation(data);
  };

  return (
    <Dialog>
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
              disabled={createEmployeeLoading}
              onClick={handleSubmit}
            >
              {createEmployeeLoading ? <Spinner /> : "Import"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  );
}
