"use client";

import EditModal from "@/components/EditModal";
import { useEmployees } from "@/hooks/employee/useEmployees";
import { Chip, Spinner, Table } from "@heroui/react";
import { Send } from "lucide-react";
import DeleteButton from "./DeleteButton";

const EmployeTable = () => {
  const { data: employees, isLoading: fetchEmployeesLoading } = useEmployees();

  if (fetchEmployeesLoading) {
    return (
      <div className="mx-auto mt-16">
        <Spinner color="current" size="xl" />
      </div>
    );
  }

  return (
    <Table>
      <Table.ScrollContainer className="max-h-[70vh] overflow-y-auto">
        <Table.Content aria-label="Team members" className="min-w-[600px]">
          <Table.Header className="sticky top-0 z-10">
            <Table.Column isRowHeader>Nama</Table.Column>
            <Table.Column>Posisi</Table.Column>
            <Table.Column>Status</Table.Column>
            <Table.Column>Email</Table.Column>
            <Table.Column>Whatsapp</Table.Column>
            <Table.Column>Aksi</Table.Column>
          </Table.Header>
          <Table.Body>
            {employees?.length ? (
              employees?.map((employee) => (
                <Table.Row key={employee.id}>
                  <Table.Cell className="whitespace-nowrap">
                    {employee.name}
                  </Table.Cell>
                  <Table.Cell className="whitespace-nowrap">
                    {employee.position}
                  </Table.Cell>
                  <Table.Cell className="whitespace-nowrap">
                    {employee.isActive ? (
                      <>
                        <Chip
                          color="success"
                          variant="primary"
                          size="sm"
                          className="text-green-50 px-2"
                        >
                          <Chip.Label>Active</Chip.Label>
                        </Chip>
                      </>
                    ) : (
                      <Chip
                        color="danger"
                        variant="primary"
                        size="sm"
                        className="text-red-50 px-2"
                      >
                        <Chip.Label>Inactive</Chip.Label>
                      </Chip>
                    )}
                  </Table.Cell>
                  <Table.Cell className="whitespace-nowrap">
                    {employee.email}
                  </Table.Cell>
                  <Table.Cell className="whitespace-nowrap">
                    {employee.whatsapp}
                  </Table.Cell>
                  <Table.Cell className="whitespace-nowrap">
                    <div className="flex gap-2">
                      <DeleteButton id={employee.id} />
                      <EditModal employee={employee} />
                      <button className="cursor-pointer text-xs px-2 py-1 bg-green-500 hover:bg-green-600 text-green-50 font-bold rounded-full flex items-center gap-1">
                        <Send size={16} />
                        Notifikasi
                      </button>
                    </div>
                  </Table.Cell>
                </Table.Row>
              ))
            ) : (
              <Table.Row>
                <Table.Cell colSpan={6}>
                  <p className="italic text-center">
                    Tidak ada data untuk ditampilkan
                  </p>
                </Table.Cell>
              </Table.Row>
            )}
          </Table.Body>
        </Table.Content>
      </Table.ScrollContainer>
    </Table>
  );
};

export default EmployeTable;
