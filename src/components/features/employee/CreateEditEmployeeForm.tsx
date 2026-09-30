"use client";

import { insertEmployeeSchema } from "@/lib/validator";
import {
  Button,
  FieldError,
  Input,
  Label,
  Modal,
  Spinner,
  Switch,
  TextField,
  toast,
} from "@heroui/react";
import { Controller, useForm } from "react-hook-form";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useCreateEmployee } from "@/hooks/employee/useCreateEmployee";
import { Dispatch, SetStateAction, useEffect } from "react";
import { Employee } from "@/types";
import { useEditEmployee } from "@/hooks/employee/useEditEmployee";

const initialValues: z.infer<typeof insertEmployeeSchema> = {
  name: "",
  email: "",
  isActive: false,
  position: "",
  whatsapp: "",
};

type CreateEditEmployeeFormProps = {
  handleModal: Dispatch<SetStateAction<boolean>>;
  defaultValues?: Employee;
};

export default function CreateEditEmployeeForm(
  props: CreateEditEmployeeFormProps,
) {
  const isEditMode = !!props.defaultValues?.id;

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<z.input<typeof insertEmployeeSchema>>({
    resolver: zodResolver(insertEmployeeSchema),
    defaultValues: initialValues,
  });

  useEffect(() => {
    if (isEditMode && props.defaultValues) {
      reset(props.defaultValues);
    }
  }, [isEditMode, props.defaultValues, reset]);

  // create
  const { mutate: createEmployeeMutation, isPending: createEmployeeLoading } =
    useCreateEmployee({
      mutationConfig: {
        onError: (error) => {
          toast.danger(error.message);
        },
        onSuccess: (data) => {
          toast.success(data.message);
        },
      },
    });

  // edit
  const { mutate: editEmployeeMutation, isPending: editEmployeeLoading } =
    useEditEmployee({
      mutationConfig: {
        onError: (error) => {
          toast.danger(error.message);
        },
        onSuccess: () => {
          toast.success("Data pegawai berhasil diperbarui");
        },
      },
    });

  const isWorking = createEmployeeLoading || editEmployeeLoading;

  const onSubmit = (data: z.output<typeof insertEmployeeSchema>) => {
    if (isEditMode) {
      editEmployeeMutation({ ...data, id: props.defaultValues?.id as string });
    } else {
      createEmployeeMutation(data);
    }
    reset();
    props.handleModal(false);
  };

  return (
    <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
      <Controller
        name="name"
        control={control}
        render={({ field }) => (
          <TextField isInvalid={!!errors.name} isRequired>
            <Label>Nama</Label>
            <Input {...field} placeholder="Masukkan nama" />
            <FieldError>{errors.name?.message}</FieldError>
          </TextField>
        )}
      />
      <Controller
        name="email"
        control={control}
        render={({ field }) => (
          <TextField isInvalid={!!errors.email} isRequired>
            <Label>Email</Label>
            <Input {...field} placeholder="Masukkan email" />
            <FieldError>{errors.email?.message}</FieldError>
          </TextField>
        )}
      />
      <Controller
        name="position"
        control={control}
        render={({ field }) => (
          <TextField isInvalid={!!errors.position} isRequired>
            <Label>Posisi</Label>
            <Input {...field} placeholder="Masukkan posisi" />
            <FieldError>{errors.position?.message}</FieldError>
          </TextField>
        )}
      />
      <Controller
        name="whatsapp"
        control={control}
        render={({ field }) => (
          <TextField isInvalid={!!errors.whatsapp} isRequired>
            <Label>Whatsapp</Label>
            <Input {...field} placeholder="Masukkan whatsapp" />
            <FieldError>{errors.whatsapp?.message}</FieldError>
          </TextField>
        )}
      />
      <Controller
        name="isActive"
        control={control}
        render={({ field }) => {
          return (
            <div className="flex flex-col gap-1">
              <Switch isSelected={field.value} onChange={field.onChange}>
                <Switch.Content>
                  Status Pegawai
                  <Switch.Control>
                    <Switch.Thumb />
                  </Switch.Control>
                </Switch.Content>
              </Switch>
              <p className="text-sm text-muted">
                Pegawai {field.value ? "aktif" : "non-aktif"}
              </p>
            </div>
          );
        }}
      />

      <Modal.Footer>
        <Button className="w-full" type="submit" isDisabled={isWorking}>
          {isWorking ? <Spinner color="current" /> : "Simpan"}
        </Button>
      </Modal.Footer>
    </form>
  );
}
