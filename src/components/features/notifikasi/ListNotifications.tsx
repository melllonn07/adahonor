"use client";

import { useState } from "react";
import { useNotifications } from "@/hooks/notification/useNotifications";
import NotificationCard, { NotificationCardItem } from "./NotificationCard";
import { Spinner } from "@/components/ui/spinner";
import { Button } from "@/components/ui/button";
import { isDirectNotification } from "@/lib/utils";

type HistoryFilter = "all" | "direct" | "scheduled";

export default function ListNotifications() {
  const [filter, setFilter] = useState<HistoryFilter>("all");
  const { data: notifications, isLoading: fetchNotificationLoading } =
    useNotifications();

  if (fetchNotificationLoading) return <Spinner />;

  const items = (notifications as NotificationCardItem[] | undefined) ?? [];
  const directCount = items.filter((item) => isDirectNotification(item)).length;
  const scheduledCount = items.length - directCount;

  const filteredItems = items.filter((item) => {
    if (filter === "direct") return isDirectNotification(item);
    if (filter === "scheduled") return !isDirectNotification(item);
    return true;
  });

  const filterTabs: { id: HistoryFilter; label: string; count: number }[] = [
    { id: "all", label: "Semua", count: items.length },
    { id: "direct", label: "Kirim Langsung", count: directCount },
    { id: "scheduled", label: "Penjadwalan", count: scheduledCount },
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {filterTabs.map((tab) => (
          <Button
            key={tab.id}
            type="button"
            size="sm"
            variant={filter === tab.id ? "default" : "outline"}
            onClick={() => setFilter(tab.id)}
          >
            {tab.label} ({tab.count})
          </Button>
        ))}
      </div>

      {filteredItems.length === 0 ? (
        <div className="rounded-lg border border-dashed p-8 text-center text-sm text-muted-foreground">
          Belum ada riwayat pengiriman pesan pada kategori ini.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-4 xl:grid-cols-4 2xl:grid-cols-5">
          {filteredItems.map((notification) => (
            <div className="flex flex-col gap-2" key={notification.id}>
              <NotificationCard notification={notification} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
