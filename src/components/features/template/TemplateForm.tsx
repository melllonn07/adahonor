"use client";

import { Button } from "@/components/ui/button";
import { DialogClose, DialogFooter } from "@/components/ui/dialog";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Spinner } from "@/components/ui/spinner";
import { Textarea } from "@/components/ui/textarea";
import { useCreateTemplate } from "@/hooks/template/useCreateTemplate";
import { useEditTemplate } from "@/hooks/template/useEditTemplate";
import { templateGajiPokokVariables } from "@/lib/utils";
import { insertTemplateSchema, updateTemplateSchema } from "@/lib/validator";
import { zodResolver } from "@hookform/resolvers/zod";
import { Dispatch, SetStateAction, useEffect, useRef } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import z from "zod";

const initialValues: z.infer<typeof insertTemplateSchema> = {
  slug: "",
  content: "",
};

type TemplateFormProps = {
  handleModal: Dispatch<SetStateAction<boolean>>;
  defaultContent?: z.infer<typeof updateTemplateSchema>;
  slug: string;
  templateVariables: Record<string, string>[];
};

export default function TemplateForm(props: TemplateFormProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const isEditMode = !!props.defaultContent;

  const {
    handleSubmit,
    formState: { errors },
    control,
    reset,
    setValue,
    register,
    watch,
  } = useForm<z.infer<typeof insertTemplateSchema>>({
    resolver: zodResolver(insertTemplateSchema),
    defaultValues: initialValues,
  });

  useEffect(() => {
    setValue("slug", props.slug as string);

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
      slug: props.slug as string,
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

  const insertVariable = (variable: string) => {
    const textarea = textareaRef.current;

    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;

    const newContent =
      content.substring(0, start) + variable + content.substring(end);

    setValue("content", newContent, {
      shouldDirty: true,
      shouldValidate: true,
    });

    requestAnimationFrame(() => {
      textarea.focus();

      const cursorPosition = start + variable.length;

      textarea.setSelectionRange(cursorPosition, cursorPosition);
    });
  };

  const content = watch("content");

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
      <div className="flex flex-col gap-4">
        <FieldGroup>
          <Controller
            name="content"
            control={control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="content">Template</FieldLabel>
                <Textarea
                  {...field}
                  ref={(element) => {
                    register("content").ref(element);
                    textareaRef.current = element;
                  }}
                  aria-invalid={fieldState.invalid}
                  name="content"
                  id="content"
                  placeholder="Tulis template pesan..."
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
        </FieldGroup>

        <div>
          <p className="font-semibold mb-2">Variable yang tersedia :</p>
          <div className="h-fit flex flex-wrap gap-1">
            {props.templateVariables.map((variable) => (
              <Button
                className="cursor-pointer"
                key={variable.value}
                type="button"
                variant="secondary"
                size="xs"
                onClick={() => insertVariable(variable.value)}>
                {variable.label}
              </Button>
            ))}
          </div>
        </div>
      </div>

      <DialogFooter>
        <DialogClose render={<Button variant="outline">Batal</Button>} />
        <Button type="submit">
          {isWorking ? <Spinner color="current" /> : "Simpan"}
        </Button>
      </DialogFooter>
    </form>
  );
}
