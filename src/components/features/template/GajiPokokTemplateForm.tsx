"use client";

import { Button } from "@/components/ui/button";
import { DialogClose, DialogFooter } from "@/components/ui/dialog";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { Textarea } from "@/components/ui/textarea";
import { useCreateTemplate } from "@/hooks/template/useCreateTemplate";
import { useEditTemplate } from "@/hooks/template/useEditTemplate";
import { insertTemplateSchema, updateTemplateSchema } from "@/lib/validator";
import { zodResolver } from "@hookform/resolvers/zod";
import { usePathname } from "next/navigation";
import { Dispatch, SetStateAction, useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import z from "zod";

const initialValues: z.infer<typeof insertTemplateSchema> = {
  slug: "",
  content: "",
};

type CreateEditGajiPokokTemplateFormProps = {
  handleModal: Dispatch<SetStateAction<boolean>>;
  defaultContent?: z.infer<typeof updateTemplateSchema>;
};

export default function CreateEditGajiPokokTemplateForm(
  props: CreateEditGajiPokokTemplateFormProps,
) {
  const pathname = usePathname();
  const slug = pathname.split("/").at(2);

  const isEditMode = !!props.defaultContent;

  const {
    handleSubmit,
    formState: { errors },
    control,
    reset,
    setValue,
  } = useForm<z.infer<typeof insertTemplateSchema>>({
    resolver: zodResolver(insertTemplateSchema),
    defaultValues: initialValues,
  });

  useEffect(() => {
    setValue("slug", slug as string);

    if (isEditMode && props.defaultContent) {
      reset(props.defaultContent);
    }
  }, [isEditMode, props.defaultContent, reset]);

  // create
  const { mutate: createTemplateMutation, isPending: createTemplateLoading } =
    useCreateTemplate({
      mutationConfig: {
        onError: (error) => {
          toast.error(error.message);
        },
        onSuccess: () => {
          toast.success("Berhasil membuat template");
        },
      },
    });

  //edit
  const { mutate: editTemplateMutation, isPending: editTemplateLoading } =
    useEditTemplate({
      slug: slug as string,
      mutationConfig: {
        onError: (error) => {
          toast.error(error.message);
        },
        onSuccess: () => {
          toast.success("Berhasil merubah template");
        },
      },
    });

  const isWorking = createTemplateLoading || editTemplateLoading;

  const onSubmit = (data: z.infer<typeof insertTemplateSchema>) => {
    if (!isEditMode) {
      createTemplateMutation(data);
    } else {
      editTemplateMutation(data);
    }
    reset();
    props.handleModal(false);
  };

  return (
    <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
      <FieldGroup>
        <Controller
          name="content"
          control={control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="content">Template</FieldLabel>
              <Textarea
                {...field}
                aria-invalid={fieldState.invalid}
                name="content"
                id="content"
                placeholder="Tulis template pesan..."
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
      </FieldGroup>
      <DialogFooter>
        <DialogClose render={<Button variant="outline">Batal</Button>} />
        <Button type="submit">
          {isWorking ? <Spinner color="current" /> : "Simpan"}
        </Button>
      </DialogFooter>
    </form>
  );
}
