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
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { useCreateHonorMakanWithLink } from "@/hooks/honor-makan/useCreateHonorMakanWithLink";
import { insertWithLinkSchema } from "@/lib/validator";
import { zodResolver } from "@hookform/resolvers/zod";
import { Sheet } from "lucide-react";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import z from "zod";

export default function HonorMakanImportLink() {
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  const form = useForm<z.infer<typeof insertWithLinkSchema>>({
    defaultValues: {
      url: "",
    },
    resolver: zodResolver(insertWithLinkSchema),
  });

  const { mutate: createWithLinkMutation, isPending: createWithLinkLoading } =
    useCreateHonorMakanWithLink({
      mutationConfig: {
        onSuccess: () => {
          toast.success("Data berhasil di input");
        },
        onError: (err) => {
          toast.error(err.message);
        },
      },
    });

  const onSubmit = (data: z.infer<typeof insertWithLinkSchema>) => {
    createWithLinkMutation(data);
    setIsModalOpen(false);
  };

  return (
    <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
      <DialogTrigger
        render={
          <Button variant="default">
            <Sheet className="stroke-blue-50" />
            Import Link
          </Button>
        }
      />
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>Import Link Spreadsheet</DialogTitle>
          <DialogDescription>
            Menambahkan data Pegawai dengan link Spreadsheet
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <FieldGroup>
            <Controller
              name="url"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="url">Url</FieldLabel>
                  <Input
                    {...field}
                    aria-invalid={fieldState.invalid}
                    id="url"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </FieldGroup>
          <DialogFooter>
            <Button
              className="w-full"
              type="submit"
              disabled={createWithLinkLoading}
            >
              {createWithLinkLoading ? <Spinner /> : "Import"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
