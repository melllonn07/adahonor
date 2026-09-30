"use client";

import { Button, Modal } from "@heroui/react";
import { Send } from "lucide-react";

const BatchNotificationButton = () => {
  const onSubmit = () => {
    console.log("terkirim!!!!!");
  };

  return (
    <Modal>
      <Button
        size="sm"
        className="w-1/2 sm:w-fit bg-green-500 hover:bg-green-600"
      >
        <Send />
        Kirim Batch Notifikasi
      </Button>
      <Modal.Backdrop>
        <Modal.Container>
          <Modal.Dialog className="sm:max-w-sm">
            <Modal.CloseTrigger />
            <Modal.Header>
              <Modal.Icon className="bg-default text-foreground">
                <Send color="#51cf66" />
              </Modal.Icon>
              <Modal.Heading>Kirim Notifikasi ke Semua Orang</Modal.Heading>
            </Modal.Header>
            <Modal.Body>
              <p>
                Kamu akan mengirimkan notifikasi ke semua orang yang ada di list
                pegawai, hanya pegawai dengan status "active" yang akan menerima
                notifikasi.
              </p>
            </Modal.Body>
            <Modal.Footer>
              <Button
                onClick={onSubmit}
                className="w-full bg-green-500 text-green-50"
                slot="close"
              >
                Kirim
              </Button>
            </Modal.Footer>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  );
};

export default BatchNotificationButton;
