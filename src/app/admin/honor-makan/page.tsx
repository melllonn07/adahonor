import BatchNotificationButton from "@/components/BatchNotificationButton";
import DeleteRecordHonorMakan from "@/components/features/honor-makan/DeleteRecordHonorMakan";
import HonorMakanImport from "@/components/features/honor-makan/HonorMakanImport";
import HonorMakanImportLink from "@/components/features/honor-makan/HonorMakanImportLink";
import HonorMakanTable from "@/components/features/honor-makan/HonorMakanTable";
import CreateNotificationForm from "@/components/features/notifikasi/CreateNotificationForm";
import MessageTemplate from "@/components/features/template/MessageTemplate";
import { templateHonorMakanVariables } from "@/lib/utils";

function Page() {
  const notificationData = {
    templateSlug: "honor-makan",
    recipientSource: "honor-makan",
  };

  return (
    <div className="w-full h-full">
      <div className="mb-8">
        <p className="page-title">Honor</p>
      </div>
      <div className="flex flex-wrap gap-2 sm:gap-4">
        <HonorMakanImport />
        <HonorMakanImportLink />
        <MessageTemplate templateVariables={templateHonorMakanVariables} />
        <BatchNotificationButton
          templateName="honor-makan"
          source="honor_makan"
        />
        <DeleteRecordHonorMakan />
        <CreateNotificationForm notificationData={notificationData} />
      </div>

      <div className="mt-8 w-full h-full">
        <HonorMakanTable />
      </div>
    </div>
  );
}

export default Page;
