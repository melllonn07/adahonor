import BatchNotificationButton from "@/components/BatchNotificationButton";
import GajiPokokTable from "@/components/features/gaji-pokok/GajiPokokTable";
import GajiPokokImport from "@/components/features/export-spreadsheet/GajiPokokImport";
import GajiPokokMessageTemplate from "@/components/features/template/GajiPokokMessageTemplate";
import DeleteRecordGajiPokok from "@/components/features/gaji-pokok/DeleteRecordGajiPokok";

function Page() {
  return (
    <div className="w-full h-full">
      <div className="mb-8">
        <p className="page-title">Gaji Pokok & Tukin</p>
      </div>
      <div className="flex gap-2 sm:gap-4">
        <GajiPokokImport />
        <GajiPokokMessageTemplate />
        <BatchNotificationButton />
        <DeleteRecordGajiPokok />
        {/* <AddModal /> */}
      </div>

      <div className="mt-8 w-full h-full">
        <GajiPokokTable />
      </div>
    </div>
  );
}

export default Page;
