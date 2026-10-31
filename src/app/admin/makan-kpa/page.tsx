import BatchNotificationButton from "@/components/BatchNotificationButton";
import DeleteRecordMakanKpa from "@/components/features/makan-kpa/DeleteRecordMakanKpa";
import MakanKpaImport from "@/components/features/makan-kpa/MakanKpaImport";
import MakanKpaImportLink from "@/components/features/makan-kpa/MakanKpaImportLink";
import MakanKpaTable from "@/components/features/makan-kpa/MakanKpaTable";
import CreateNotificationForm from "@/components/features/notifikasi/CreateNotificationForm";
import MessageTemplate from "@/components/features/template/MessageTemplate";
import { templateMakanKpaVariables } from "@/lib/utils";

function Page() {
  const notificationData = {
    templateSlug: "makan-kpa",
    recipientSource: "makan-kpa",
  };

  return (
    <div className="w-full h-full">
      <div className="mb-8">
        <p className="page-title">Uang Makan</p>
      </div>
      <div className="flex flex-wrap gap-2 sm:gap-4">
        <MakanKpaImport />
        <MakanKpaImportLink />
        <MessageTemplate templateVariables={templateMakanKpaVariables} />
        <BatchNotificationButton templateName="makan-kpa" source="makan_kpa" />
        <DeleteRecordMakanKpa />
        <CreateNotificationForm notificationData={notificationData} />
      </div>

      <div className="mt-8 w-full h-full">
        <MakanKpaTable />
      </div>
    </div>
  );
}

export default Page;
