"use client";

import { Button, Modal } from "@heroui/react";
import { useState } from "react";
import CreateEditEmployeeForm from "./features/employee/CreateEditEmployeeForm";
import { Edit } from "lucide-react";
import { Employee } from "@/types";

export default function EditModal({ employee }: { employee: Employee }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Modal isOpen={isOpen} onOpenChange={setIsOpen}>
      <Button size="sm" variant="secondary">
        <Edit />
        Ubah
      </Button>
      <Modal.Backdrop>
        <Modal.Container>
          <Modal.Dialog className="sm:max-w-md">
            <Modal.CloseTrigger />
            <Modal.Header>
              <Modal.Heading>Ubah data pegawai</Modal.Heading>
            </Modal.Header>
            <Modal.Body>
              <CreateEditEmployeeForm
                handleModal={setIsOpen}
                defaultValues={employee}
              />
            </Modal.Body>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  );
}
