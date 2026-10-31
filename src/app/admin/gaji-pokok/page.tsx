import BatchNotificationButton from "@/components/BatchNotificationButton";
import GajiPokokImport from "@/components/features/gaji-pokok/GajiPokokImport";
import GajiPokokImportLink from "@/components/features/gaji-pokok/GajiPokokImportLink";
import DeleteRecordGajiPokok from "@/components/features/gaji-pokok/DeleteRecordGajiPokok";
import GajiPokokTable from "@/components/features/gaji-pokok/GajiPokokTable";
import MessageTemplate from "@/components/features/template/MessageTemplate";
import { templateGajiPokokVariables } from "@/lib/utils";
import CreateNotificationForm from "@/components/features/notifikasi/CreateNotificationForm";

function Page() {
  const notificationData = {
    templateSlug: "gaji-pokok",
    recipientSource: "gaji-pokok",
  };

  return (
    <div className="w-full h-full">
      <div className="mb-8">
        <p className="page-title">Gaji Pokok & Tukin</p>
      </div>
      <div className="flex flex-wrap gap-2 sm:gap-4">
        <GajiPokokImport />
        <GajiPokokImportLink />
        <MessageTemplate templateVariables={templateGajiPokokVariables} />
        <BatchNotificationButton
          templateName="gaji-pokok"
          source="gaji_tukin"
        />
        <DeleteRecordGajiPokok />
        <CreateNotificationForm notificationData={notificationData} />
      </div>

      <div className="mt-8 w-full h-full">
        <GajiPokokTable />
      </div>
    </div>
  );
}

export default Page;
