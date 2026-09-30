"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useTemplate } from "@/hooks/template/useTemplate";
import { FileTypeCorner } from "lucide-react";
import { useState } from "react";
import CreateEditTemplateForm from "./features/export-spreadsheet/CreateEditTemplateForm";

export default function MessageTemplate() {
  const [isOpen, setIsOpen] = useState(false);

  const { data: message_template, isLoading: fetchTemplateLoading } =
    useTemplate();

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger
        render={
          <Button variant="outline">
            <FileTypeCorner />
            Template Pesan
          </Button>
        }
      />
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>Template Pesan</DialogTitle>
          <DialogDescription>
            Template yang digunakan sebagai pesan di Whatsapp
          </DialogDescription>
        </DialogHeader>
        <CreateEditTemplateForm
          handleModal={setIsOpen}
          defaultContent={message_template}
        />
      </DialogContent>
    </Dialog>
  );
}
