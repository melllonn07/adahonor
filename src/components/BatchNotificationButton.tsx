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
import { useState } from "react";
import { toast } from "sonner";
import { queryClient } from "@/lib/query-client";
import { getNotificationsQueryKey } from "@/hooks/notification/useNotifications";

const BatchNotificationButton = ({
  templateName,
  source,
}: {
  templateName: string;
  source: string;
}) => {
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);

  const handleSendNotification = async () => {
    try {
      setLoading(true);

      const response = await fetch("/api/fonnte", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ templateName, source }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Gagal mengirim notifikasi");
      }

      console.log("Hasil:", data);

      // Tutup popup setelah berhasil
      setOpen(false);

      toast.success(
        `Notifikasi diproses (jeda 1 menit per kontak)!\n\n` +
          `Total: ${data.total}\n` +
          `Masuk antrean: ${data.sent}\n` +
          `Gagal: ${data.failed}`,
      );
    } catch (error) {
      console.error(error);

      toast.error(error instanceof Error ? error.message : "Terjadi kesalahan");
    } finally {
      await queryClient.invalidateQueries({
        queryKey: getNotificationsQueryKey(),
      });
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button
            variant="default"
            className="bg-green-500 text-green-50 hover:bg-green-400"
          >
            <Send />
            Kirim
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
          <Button
            type="button"
            onClick={handleSendNotification}
            disabled={loading}
            className="rounded-md bg-black px-4 py-2 text-white disabled:opacity-50"
          >
            {loading ? "Mengirim..." : "Kirim Notifikasi"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default BatchNotificationButton;
