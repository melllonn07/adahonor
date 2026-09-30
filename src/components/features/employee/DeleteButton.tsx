"use client";

import { useDeleteEmployee } from "@/hooks/employee/useDeleteEmployee";
import { Button, Modal, Spinner, toast } from "@heroui/react";
import { Trash } from "lucide-react";

export default function DeleteButton({ id }: { id: string }) {
  const { mutate: deleteEmployeeMutation, isPending: deleteEmployeeLoading } =
    useDeleteEmployee({
      mutationConfig: {
        onSuccess: () => {
          toast.success("Data berhasil dihapus");
        },
      },
    });

  return (
    <Modal>
      <Button variant="danger" size="sm">
        <Trash size={16} />
        Hapus
      </Button>
      <Modal.Backdrop>
        <Modal.Container>
          <Modal.Dialog className="sm:max-w-[360px]">
            <Modal.CloseTrigger />
            <Modal.Header>
              <Modal.Icon className="bg-red-500 text-foreground">
                <Trash className="stroke-red-50" />
              </Modal.Icon>
              <Modal.Heading>Konfirmasi hapus data</Modal.Heading>
            </Modal.Header>
            <Modal.Body>
              <p>
                Data ini akan dihapus secara permanen dan tidak bisa
                dikembalikan lagi, apa anda yakin untuk menghapus data?
              </p>
            </Modal.Body>
            <Modal.Footer>
              <Button
                onClick={() => deleteEmployeeMutation(id)}
                className="w-full"
                slot="close"
                isDisabled={deleteEmployeeLoading}
                variant="danger"
              >
                {deleteEmployeeLoading ? <Spinner color="danger" /> : "Hapus"}
              </Button>
            </Modal.Footer>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  );
}
