"use client";

import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const BatchNotificationButton = () => {
  const onSubmit = () => {
    console.log("terkirim!!!!!");
  };

  return (
    <Dialog>
      <DialogTrigger
        render={
          <Button
            variant="default"
            className="bg-green-500 text-green-50 hover:bg-green-400"
          >
            <Send />
            Kirim Batch Notifikasi
          </Button>
        }
      />
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>Kirim Notifikasi ke Semua Orang</DialogTitle>
          <DialogDescription>
            Kamu akan mengirimkan notifikasi ke semua orang yang ada pada list
            tabel pegawai, pastikan data sudah diinput dengan benar.
          </DialogDescription>
        </DialogHeader>

        <DialogFooter>
          <DialogClose render={<Button variant="outline">Batal</Button>} />
          <Button type="submit" onClick={() => onSubmit}>
            Kirim
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default BatchNotificationButton;
