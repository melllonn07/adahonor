import EmployeeImport from "@/components/features/export-spreadsheet/EmployeeImoprt";
import MessageTemplate from "@/components/MessageTemplate";

function Page() {
  return (
    <div className="w-full h-full">
      <div className="mb-8">
        <p className="page-title">Halaman Gaji Pokok</p>
      </div>
      <div className="flex items-center justify-between">
        <div className="flex gap-2 sm:gap-4">
          <EmployeeImport />
          <MessageTemplate />
        </div>
        <div className="flex gap-2 sm:gap-4 sm:justify-self-end">
          {/* <BatchNotificationButton /> */}
          {/* <AddModal /> */}
        </div>
      </div>

      {/* <EmployeTable /> */}
    </div>
  );
}

export default Page;
