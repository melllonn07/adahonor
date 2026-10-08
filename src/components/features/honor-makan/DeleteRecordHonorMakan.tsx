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
import { useDeleteAllHonorMakan } from "@/hooks/honor-makan/useDeleteAllHonorMakan";
import { Trash } from "lucide-react";
import { useState } from "react";

export default function DeleteRecordHonorMakan() {
  const [openModal, setOpenModal] = useState<boolean>(false);

  const {
    mutate: deleteAllHonorMakanMutation,
    isPending: deleteAllHonorMakanLoading,
  } = useDeleteAllHonorMakan();

  return (
    <Dialog open={openModal} onOpenChange={setOpenModal}>
      <DialogTrigger
        render={
          <Button variant="destructive">
            <Trash />
            Hapus Semua
          </Button>
        }
      />
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>Menghapus semua record</DialogTitle>
          <DialogDescription>
            Anda akan menghapus semua data yang ada pada table. Data akan
            dihapus secara permanen dan tidak dapat dikembalikan lagi.
          </DialogDescription>
        </DialogHeader>

        <DialogFooter>
          <DialogClose render={<Button variant="outline">Batal</Button>} />
          <Button
            variant="destructive"
            onClick={() => {
              deleteAllHonorMakanMutation();
              setOpenModal(false);
            }}
            disabled={deleteAllHonorMakanLoading}
          >
            {deleteAllHonorMakanLoading ? <Spinner /> : "Hapus Semua"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
