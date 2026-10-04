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
import { Spinner } from "@/components/ui/spinner";
import { useTemplate } from "@/hooks/template/useTemplate";
import { FileTypeCorner } from "lucide-react";
import { usePathname } from "next/navigation";
import { useState } from "react";
import TemplateForm from "./TemplateForm";

export default function MessageTemplate({
  templateVariables,
}: {
  templateVariables: Record<string, string>[];
}) {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const slug = pathname.split("/").at(2);

  const { data: message_template, isLoading: fetchTemplateLoading } =
    useTemplate({
      slug: slug as string,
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
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Template Pesan</DialogTitle>
          <DialogDescription>
            Template yang digunakan sebagai pesan di Whatsapp
          </DialogDescription>
        </DialogHeader>
        {fetchTemplateLoading ? (
          <Spinner className="mx-auto" />
        ) : (
          <TemplateForm
            handleModal={setIsOpen}
            defaultContent={message_template}
            slug={slug as string}
            templateVariables={templateVariables}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}
