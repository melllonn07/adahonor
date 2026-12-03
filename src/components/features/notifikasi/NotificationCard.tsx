import { AlarmClock, CalendarClock, Contact, Send } from "lucide-react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  dateFormatter,
  isDirectNotification,
  NOTIFICATION_SOURCE_LABELS,
} from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import DeleteNotification from "./DeleteNotification";

export type NotificationCardItem = {
  id: string;
  created_at: string;
  scheduled_at: string;
  started_at: string | null;
  completed_at: string | null;
  template_slug: string;
  status: string;
  recipient_source: string;
  error_message: string | null;
};

export default function NotificationCard({
  notification,
}: {
  notification: NotificationCardItem;
}) {
  const isDirect = isDirectNotification(notification);
  const sourceLabel =
    NOTIFICATION_SOURCE_LABELS[notification.recipient_source] ??
    notification.recipient_source;

  return (
    <Card size="sm" className="mx-auto flex h-full w-full max-w-xs flex-col">
      <CardHeader>
        <CardTitle className="flex flex-wrap items-center justify-between gap-1.5">
          <StatusBadge status={notification.status} />
          <Badge variant="outline" className="gap-1 font-normal">
            {isDirect ? (
              <>
                <Send className="size-3" />
                Kirim Langsung
              </>
            ) : (
              <>
                <CalendarClock className="size-3" />
                Penjadwalan
              </>
            )}
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-1">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2 text-sm">
            <AlarmClock size={16} className="shrink-0 text-muted-foreground" />
            <p>{dateFormatter(notification.scheduled_at)}</p>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Contact size={16} className="shrink-0 text-muted-foreground" />
            <p>{sourceLabel}</p>
          </div>
          {notification.status === "failed" && notification.error_message && (
            <p className="rounded-md bg-destructive/10 px-2.5 py-1.5 text-xs text-destructive">
              {notification.error_message}
            </p>
          )}
        </div>
      </CardContent>
      <CardFooter className="flex-col gap-2">
        <DeleteNotification id={notification.id} />
      </CardFooter>
    </Card>
  );
}

function StatusBadge({ status }: { status: string }) {
  let displayedStatus;
  if (status === "accepted" || status === "accpeted") {
    displayedStatus = <Badge className="bg-green-500">Terkirim</Badge>;
  } else if (status === "scheduled") {
    displayedStatus = <Badge className="bg-blue-500">Dijadwalkan</Badge>;
  } else if (status === "failed") {
    displayedStatus = <Badge className="bg-red-500">Gagal</Badge>;
  } else if (status === "processing") {
    displayedStatus = <Badge className="bg-orange-500">Diproses</Badge>;
  }

  return <>{displayedStatus}</>;
}
