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
import { useDeleteGajiPokok } from "@/hooks/gaji-pokok/useDeleteGajiPokok";
import { Trash } from "lucide-react";
import { toast } from "sonner";

export default function DeleteButton({ id }: { id: string }) {
  const { mutate: deleteGajiPokokMutation, isPending: deleteGajiPokokLoading } =
    useDeleteGajiPokok({
      mutationConfig: {
        onSuccess: () => {
          toast.success("Data berhasil dihapus");
        },
      },
    });

  return (
    <Dialog>
      <DialogTrigger
        render={
          <Button variant="outline">
            <Trash size={16} />
            Hapus
          </Button>
        }
      />
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>Konfirmasi hapus data</DialogTitle>
          <DialogDescription>
            Data ini akan dihapus secara permanen dan tidak bisa dikembalikan
            lagi, apa anda yakin untuk menghapus data?
          </DialogDescription>
        </DialogHeader>

        <DialogFooter>
          <DialogClose render={<Button variant="outline">Cancel</Button>} />
          <Button
            onClick={() => deleteGajiPokokMutation(id)}
            className="w-full"
            slot="close"
            disabled={deleteGajiPokokLoading}
            variant="destructive"
          >
            {deleteGajiPokokLoading ? <Spinner /> : "Hapus"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
