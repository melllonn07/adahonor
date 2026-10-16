import { AlarmClock, Contact, Layers } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { dateFormatter } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import DeleteNotification from "./DeleteNotification";

type NotificationCardProps = {
  id: string;
  created_at: string;
  scheduled_at: string;
  started_at: string;
  completed_at: string;
  template_slug: string;
  status: string;
  recipient_source: string;
  error_message: string;
};

export default function NotificationCard({
  notification,
}: {
  notification: NotificationCardProps;
}) {
  return (
    <Card size="sm" className="mx-auto w-full max-w-xs">
      <CardHeader>
        <CardTitle className="capitalize">
          <StatusBadge status={notification.status} />
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <AlarmClock size={16} />
            <p className="">{dateFormatter(notification.scheduled_at)}</p>
          </div>
          <div className="flex items-center gap-2">
            <Contact size={16} />
            <p>{notification.recipient_source}</p>
          </div>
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
    displayedStatus = <Badge className="bg-orange-500">diproses</Badge>;
  }

  return <>{displayedStatus}</>;
}
