"use client";

import { Button, Modal } from "@heroui/react";
import { Plus } from "lucide-react";
import { useState } from "react";
import CreateEditEmployeeForm from "./features/employee/CreateEditEmployeeForm";

const AddModal = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Modal isOpen={isOpen} onOpenChange={setIsOpen}>
      <Button size="sm" variant="secondary" className="w-1/2 sm:w-fit">
        <Plus />
        Tambah Peserta
      </Button>
      <Modal.Backdrop>
        <Modal.Container>
          <Modal.Dialog className="sm:max-w-md">
            <Modal.CloseTrigger />
            <Modal.Header>
              <Modal.Heading>Tambah pegawai baru</Modal.Heading>
            </Modal.Header>
            <Modal.Body>
              <CreateEditEmployeeForm handleModal={setIsOpen} />
            </Modal.Body>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  );
};

export default AddModal;
