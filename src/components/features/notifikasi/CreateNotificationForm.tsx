"use client";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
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
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useCreateNotification } from "@/hooks/notification/useCreateNotification";
import { insertNotificationSchema } from "@/lib/validator";
import { zodResolver } from "@hookform/resolvers/zod";
import { format } from "date-fns";
import { CalendarClock, CalendarDays } from "lucide-react";
import { useState } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";
import z from "zod";

type CreateNotificationFormProps = {
  notificationData?: {
    templateSlug: string;
    recipientSource: string;
  };
};

const initialValues: z.infer<typeof insertNotificationSchema> = {
  templateSlug: "",
  recipientSource: "gaji-pokok",
  scheduledAt: "",
};

export default function CreateNotificationForm(
  props: CreateNotificationFormProps,
) {
  const [modalOpen, setModalOpen] = useState<boolean>(false);

  const form = useForm<z.infer<typeof insertNotificationSchema>>({
    resolver: zodResolver(insertNotificationSchema),
    defaultValues: props.notificationData
      ? ({
          templateSlug: props.notificationData.templateSlug,
          recipientSource: props.notificationData.recipientSource,
          scheduledAt: "",
        } as z.infer<typeof insertNotificationSchema>)
      : initialValues,
  });

  const recipientSource = useWatch({
    control: form.control,
    name: "recipientSource",
  });

  form.setValue("templateSlug", recipientSource, { shouldValidate: true });

  const { mutate: createNotification, isPending: createNotificationLoading } =
    useCreateNotification({
      mutationConfig: {
        onError: (error) => {
          toast.error(error.message);
        },
        onSuccess: (result) => {
          if (!result.success) {
            toast.error(result.error);
            return;
          }

          toast.success(result.message);
        },
      },
    });

  const onSubmit = (data: z.infer<typeof insertNotificationSchema>) => {
    createNotification(data);
    form.reset();
    setModalOpen(false);
  };

  return (
    <Dialog open={modalOpen} onOpenChange={setModalOpen}>
      <DialogTrigger
        render={
          <Button variant="default">
            <CalendarClock className="stroke-blue-50" />
            Buat Penjadwalan
          </Button>
        }
      />
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>Buat Jadwal Notifikasi</DialogTitle>
          <DialogDescription>
            Menambahkan jadwal notifikasi baru, klik simpan jika sudah selesai.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <FieldGroup>
            <Controller
              name="recipientSource"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field
                  data-invalid={fieldState.invalid}
                  hidden={props.notificationData ? true : false}
                >
                  <FieldLabel htmlFor="recipientSource">
                    Sumber Tabel
                  </FieldLabel>

                  <Select
                    name={field.name}
                    value={field.value}
                    onValueChange={field.onChange}
                  >
                    <SelectTrigger
                      id="recipientSource"
                      aria-invalid={fieldState.invalid}
                      className="w-full"
                    >
                      <SelectValue placeholder="Pilih sumber tabel" />
                    </SelectTrigger>

                    <SelectContent>
                      <SelectItem value="gaji-pokok">
                        Gaji Pokok/Tukin
                      </SelectItem>
                      <SelectItem value="honor-makan">Honor</SelectItem>
                      <SelectItem value="makan-kpa">Makan</SelectItem>
                      <SelectItem value="translok">Translok</SelectItem>
                    </SelectContent>
                  </Select>

                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Controller
              name="scheduledAt"
              control={form.control}
              render={({ field, fieldState }) => {
                const [datePart, timePart] = (field.value || "").split("T");

                const selectedDate = datePart
                  ? (() => {
                      const [year, month, day] = datePart
                        .split("-")
                        .map(Number);
                      return new Date(year, month - 1, day);
                    })()
                  : undefined;

                return (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel>Jadwal Notifikasi</FieldLabel>

                    <div className="flex gap-2">
                      <Popover>
                        <PopoverTrigger
                          render={
                            <Button
                              type="button"
                              variant="outline"
                              className="flex-1 justify-start font-normal"
                              aria-invalid={fieldState.invalid}
                            >
                              <CalendarDays className="mr-2 size-4" />
                              {selectedDate
                                ? format(selectedDate, "dd MMM yyyy")
                                : "Pilih tanggal"}
                            </Button>
                          }
                        />

                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar
                            mode="single"
                            selected={selectedDate}
                            onSelect={(date) => {
                              if (!date) return;

                              const newDate = format(date, "yyyy-MM-dd");
                              field.onChange(
                                `${newDate}T${timePart || "09:00"}`,
                              );
                            }}
                          />
                        </PopoverContent>
                      </Popover>

                      <Input
                        type="time"
                        className="w-[130px]"
                        value={timePart || ""}
                        aria-invalid={fieldState.invalid}
                        onChange={(event) => {
                          const time = event.target.value;

                          if (datePart) {
                            field.onChange(`${datePart}T${time}`);
                          }
                        }}
                      />
                    </div>

                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                );
              }}
            />
          </FieldGroup>
          <DialogFooter>
            <Button className="w-full" type="submit">
              Simpan
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
