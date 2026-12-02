import CreateNotificationForm from "@/components/features/notifikasi/CreateNotificationForm";
import ListNotifications from "@/components/features/notifikasi/ListNotifications";

function Page() {
  return (
    <div className="w-full h-full">
      <div className="mb-8">
        <p className="page-title">History pesan</p>
      </div>
      {/* <div className="flex gap-2 sm:gap-4">
        <CreateNotificationForm />
      </div> */}

      <div className="mt-8 w-full h-full">
        <ListNotifications />
      </div>
    </div>
  );
}

export default Page;
