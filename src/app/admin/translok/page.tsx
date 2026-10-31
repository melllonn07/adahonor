import BatchNotificationButton from "@/components/BatchNotificationButton";
import CreateNotificationForm from "@/components/features/notifikasi/CreateNotificationForm";
import MessageTemplate from "@/components/features/template/MessageTemplate";
import DeleteRecordTranslok from "@/components/features/translok/DeleteRecordTranslok";
import TranslokImport from "@/components/features/translok/TranslokImport";
import TranslokImportLink from "@/components/features/translok/TranslokImportLink";
import TranslokTable from "@/components/features/translok/TranslokTable";
import { templateTranslokVariables } from "@/lib/utils";

function Page() {
  const notificationData = {
    templateSlug: "translok",
    recipientSource: "translok",
  };

  return (
    <div className="w-full h-full">
      <div className="mb-8">
        <p className="page-title">Translok</p>
      </div>
      <div className="flex flex-wrap gap-2 sm:gap-4">
        <TranslokImport />
        <TranslokImportLink />
        <MessageTemplate templateVariables={templateTranslokVariables} />
        <BatchNotificationButton templateName="translok" source="translok" />
        <DeleteRecordTranslok />
        <CreateNotificationForm notificationData={notificationData} />
      </div>

      <div className="mt-8 w-full h-full">
        <TranslokTable />
      </div>
    </div>
  );
}

export default Page;
