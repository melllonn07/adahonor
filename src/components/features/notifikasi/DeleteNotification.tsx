"use client";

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
import { Spinner } from "@/components/ui/spinner";
import { useDeleteNotification } from "@/hooks/notification/useDeleteNotification";
import { Trash } from "lucide-react";
import { useState } from "react";

export default function DeleteNotification({ id }: { id: string }) {
  const [openModal, setOpenModal] = useState<boolean>(false);

  const { mutate: deleteNotification, isPending: deleteNotificationLoading } =
    useDeleteNotification();

  return (
    <Dialog open={openModal} onOpenChange={setOpenModal}>
      <DialogTrigger
        className="w-full"
        render={
          <Button variant="destructive">
            <Trash />
            Hapus
          </Button>
        }
      />
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>Menghapus / Membatalkan Penjadwalan</DialogTitle>
          <DialogDescription>
            Anda akan menghapus/membatalkan jadwal ini. Data akan dihapus secara
            permanen dan tidak dapat dikembalikan lagi.
          </DialogDescription>
        </DialogHeader>

        <DialogFooter>
          <DialogClose render={<Button variant="outline">Batal</Button>} />
          <Button
            variant="destructive"
            onClick={() => {
              deleteNotification(id);
              setOpenModal(false);
            }}
            disabled={deleteNotificationLoading}>
            {deleteNotificationLoading ? <Spinner /> : "Hapus"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
