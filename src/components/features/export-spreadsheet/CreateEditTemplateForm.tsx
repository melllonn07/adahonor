"use client";

import { useCreateTemplate } from "@/hooks/template/useCreateTemplate";
import { useEditTemplate } from "@/hooks/template/useEditTemplate";
import { insertTemplateSchema, updateTemplateSchema } from "@/lib/validator";
import {
  Button,
  FieldError,
  Label,
  Modal,
  Spinner,
  TextArea,
  TextField,
  toast,
} from "@heroui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Dispatch, SetStateAction, useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import z from "zod";

const initialValues: z.infer<typeof insertTemplateSchema> = {
  content: "",
};

type CreateEditTemplateFormProps = {
  handleModal: Dispatch<SetStateAction<boolean>>;
  defaultContent?: z.infer<typeof updateTemplateSchema>;
};

export default function CreateEditTemplateForm(
  props: CreateEditTemplateFormProps,
) {
  const isEditMode = !!props.defaultContent;

  const {
    handleSubmit,
    formState: { errors },
    control,
    reset,
  } = useForm<z.infer<typeof insertTemplateSchema>>({
    resolver: zodResolver(insertTemplateSchema),
    defaultValues: initialValues,
  });

  useEffect(() => {
    if (isEditMode && props.defaultContent) {
      reset(props.defaultContent);
    }
  }, [isEditMode, props.defaultContent, reset]);

  // create
  const { mutate: createTemplateMutation, isPending: createTemplateLoading } =
    useCreateTemplate({
      mutationConfig: {
        onError: (error) => {
          toast.danger(error.message);
        },
        onSuccess: () => {
          toast.success("Berhasil menambahkan template");
        },
      },
    });

  //edit
  const { mutate: editTemplateMutation, isPending: editTemplateLoading } =
    useEditTemplate({
      mutationConfig: {
        onError: (error) => {
          toast.danger(error.message);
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
      editTemplateMutation({ ...data, id: props.defaultContent?.id as string });
    }
    reset();
    props.handleModal(false);
  };

  return (
    <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
      <Controller
        name="content"
        control={control}
        render={({ field }) => (
          <TextField isInvalid={!!errors.content} isRequired>
            <Label>Template</Label>
            <TextArea
              {...field}
              placeholder="Tulis template pesan..."
              className="border border-border/80"
              rows={10}
            />
            <FieldError>{errors.content?.message}</FieldError>
          </TextField>
        )}
      />

      <Modal.Footer>
        <Button className="w-full" type="submit">
          {isWorking ? <Spinner color="current" /> : "Simpan"}
        </Button>
      </Modal.Footer>
    </form>
  );
}
