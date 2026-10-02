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
import { FileTypeCorner } from "lucide-react";
import { useState } from "react";
import CreateEditGajiPokokTemplateForm from "./GajiPokokTemplateForm";
import { useTemplate } from "@/hooks/template/useTemplate";
import { Spinner } from "@/components/ui/spinner";

export default function GajiPokokMessageTemplate() {
  const [isOpen, setIsOpen] = useState(false);

  const { data: message_template, isLoading: fetchTemplateLoading } =
    useTemplate({
      slug: "gaji-pokok",
    });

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
        {fetchTemplateLoading ? (
          <Spinner className="mx-auto" />
        ) : (
          <CreateEditGajiPokokTemplateForm
            handleModal={setIsOpen}
            defaultContent={message_template}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}
