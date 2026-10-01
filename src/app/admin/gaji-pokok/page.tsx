import BatchNotificationButton from "@/components/BatchNotificationButton";
import GajiPokokTable from "@/components/features/employee/GajiPokokTable";
import GajiPokokImport from "@/components/features/export-spreadsheet/GajiPokokImport";
import GajiPokokMessageTemplate from "@/components/features/template/GajiPokokMessageTemplate";

function Page() {
  return (
    <div className="w-full h-full">
      <div className="mb-8">
        <p className="page-title">Gaji Pokok & Tukin</p>
      </div>
      <div className="flex items-center justify-between ">
        <div className="flex gap-2 sm:gap-4">
          <GajiPokokImport />
          <GajiPokokMessageTemplate />
        </div>
        <div className="flex gap-2 sm:gap-4 sm:justify-self-end">
          <BatchNotificationButton />
          {/* <AddModal /> */}
        </div>
      </div>

      <div className="mt-8 w-full h-full max-w-[80vw] mx-auto">
        <GajiPokokTable />
      </div>
    </div>
  );
}

export default Page;
