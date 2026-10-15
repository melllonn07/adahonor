import CreateNotificationForm from "@/components/features/notifikasi/CreateNotificationForm";

function Page() {
  return (
    <div className="w-full h-full">
      <div className="mb-8">
        <p className="page-title">Notifikasi Terjadwal</p>
      </div>
      <div className="flex gap-2 sm:gap-4">
        <CreateNotificationForm />
      </div>
    </div>
  );
}

export default Page;
