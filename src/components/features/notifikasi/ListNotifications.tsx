"use client";

import { useNotifications } from "@/hooks/notification/useNotifications";
import NotificationCard from "./NotificationCard";
import { Spinner } from "@/components/ui/spinner";

export default function ListNotifications() {
  const { data: notifications, isLoading: fetchNotificationLoading } =
    useNotifications();

  if (fetchNotificationLoading) return <Spinner />;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 2xl:grid-cols-5 gap-2 sm:gap-4 flex-wrap">
      {notifications?.map((notification) => (
        <div className="flex flex-col gap-2" key={notification.id}>
          <NotificationCard notification={notification} />
        </div>
      ))}
    </div>
  );
}
