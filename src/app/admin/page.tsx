import Link from "next/link";
import {
  AlarmClock,
  ArrowRight,
  Banknote,
  CalendarClock,
  CheckCircle2,
  Coins,
  FileSpreadsheet,
  History,
  MessageSquareText,
  Send,
  TrainFront,
  Utensils,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { createClient } from "@/lib/supabase/server";
import { dateFormatter } from "@/lib/utils";

type ScheduledNotificationRow = {
  id: string;
  scheduled_at: string;
  recipient_source: string;
  status: string;
};

const SOURCE_LABELS: Record<string, string> = {
  "gaji-pokok": "Gaji Pokok & Tukin",
  translok: "Translok",
  "makan-kpa": "Uang Makan",
  "honor-makan": "Uang Honor",
};

const STATUS_CONFIG: Record<
  string,
  { label: string; className: string }
> = {
  accepted: {
    label: "Terkirim",
    className: "bg-green-500 text-white",
  },
  accpeted: {
    label: "Terkirim",
    className: "bg-green-500 text-white",
  },
  scheduled: {
    label: "Dijadwalkan",
    className: "bg-blue-500 text-white",
  },
  processing: {
    label: "Diproses",
    className: "bg-orange-500 text-white",
  },
  failed: {
    label: "Gagal",
    className: "bg-red-500 text-white",
  },
};

const QUICK_GUIDES = [
  {
    title: "1. Import Data Pegawai",
    description:
      "Pilih salah satu kategori lalu unggah file Excel/CSV atau masukkan link Google Spreadsheet.",
    icon: FileSpreadsheet,
  },
  {
    title: "2. Sesuaikan Template Pesan",
    description:
      "Atur isi pesan WhatsApp dengan variabel dinamis seperti {{nama}} sebelum pengiriman.",
    icon: MessageSquareText,
  },
  {
    title: "3. Kirim atau Jadwalkan",
    description:
      "Kirim notifikasi langsung secara batch atau buat jadwal pengiriman otomatis sesuai waktu WIB.",
    icon: Send,
  },
];

export default async function Page() {
  const supabase = await createClient();

  const [
    gajiPokokRes,
    translokRes,
    makanKpaRes,
    honorMakanRes,
    notificationsRes,
  ] = await Promise.all([
    supabase.from("gaji_tukin").select("id", { count: "exact", head: true }),
    supabase.from("translok").select("id", { count: "exact", head: true }),
    supabase.from("makan_kpa").select("id", { count: "exact", head: true }),
    supabase.from("honor_makan").select("id", { count: "exact", head: true }),
    supabase
      .from("scheduled_notifications")
      .select("id, scheduled_at, recipient_source, status")
      .order("scheduled_at", { ascending: false }),
  ]);

  const categories = [
    {
      title: "Gaji Pokok & Tukin",
      description: "Data gaji dan tunjangan pegawai",
      count: gajiPokokRes.count ?? 0,
      href: "/admin/gaji-pokok",
      icon: Banknote,
    },
    {
      title: "Translok",
      description: "Data transport lokal & perjadin",
      count: translokRes.count ?? 0,
      href: "/admin/translok",
      icon: TrainFront,
    },
    {
      title: "Uang Makan",
      description: "Data uang makan KPA pegawai",
      count: makanKpaRes.count ?? 0,
      href: "/admin/makan-kpa",
      icon: Utensils,
    },
    {
      title: "Uang Honor",
      description: "Data honor kegiatan pegawai",
      count: honorMakanRes.count ?? 0,
      href: "/admin/honor-makan",
      icon: Coins,
    },
  ];

  const notifications =
    (notificationsRes.data as ScheduledNotificationRow[] | null) ?? [];

  const totalScheduled = notifications.filter(
    (item) => item.status === "scheduled",
  ).length;
  const totalSent = notifications.filter(
    (item) => item.status === "accepted" || item.status === "accpeted",
  ).length;
  const totalFailed = notifications.filter(
    (item) => item.status === "failed",
  ).length;

  const recentNotifications = notifications.slice(0, 5);
  const totalRecipients = categories.reduce((sum, item) => sum + item.count, 0);

  return (
    <div className="space-y-6 pb-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Halo, Selamat Datang di ADA HONOR
          </h1>
          <p className="text-sm text-muted-foreground">
            BPS Muara Enim &bull; Total {totalRecipients} data penerima aktif di
            4 kategori.
          </p>
        </div>

        <Link
          href="/admin/notifikasi-terjadwal"
          className="inline-flex h-9 w-fit items-center gap-2 rounded-lg border border-border bg-background px-3 text-sm font-medium transition-colors hover:bg-muted"
        >
          <History className="size-4" />
          History Pesan
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {categories.map((category) => {
          const Icon = category.icon;
          return (
            <Link key={category.href} href={category.href} className="group">
              <Card className="h-full transition-all hover:ring-primary/40 hover:bg-accent/30">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    {category.title}
                  </CardTitle>
                  <div className="rounded-lg bg-primary/10 p-2 text-primary">
                    <Icon className="size-4" />
                  </div>
                </CardHeader>
                <CardContent className="space-y-1">
                  <div className="text-2xl font-bold">{category.count}</div>
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>{category.description}</span>
                    <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-5">
        <Card className="lg:col-span-3">
          <CardHeader className="flex flex-row items-center justify-between gap-2">
            <div>
              <CardTitle>Status Pengiriman Pesan</CardTitle>
              <CardDescription>
                Ringkasan antrean dan riwayat notifikasi WhatsApp terbaru
              </CardDescription>
            </div>
            <Link
              href="/admin/notifikasi-terjadwal"
              className="text-xs font-medium text-primary hover:underline"
            >
              Lihat semua
            </Link>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-3 gap-2">
              <div className="rounded-lg border bg-muted/40 p-3">
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <CalendarClock className="size-3.5 text-blue-500" />
                  Dijadwalkan
                </div>
                <p className="mt-1 text-lg font-semibold">{totalScheduled}</p>
              </div>
              <div className="rounded-lg border bg-muted/40 p-3">
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <CheckCircle2 className="size-3.5 text-green-500" />
                  Terkirim
                </div>
                <p className="mt-1 text-lg font-semibold">{totalSent}</p>
              </div>
              <div className="rounded-lg border bg-muted/40 p-3">
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <AlarmClock className="size-3.5 text-red-500" />
                  Gagal
                </div>
                <p className="mt-1 text-lg font-semibold">{totalFailed}</p>
              </div>
            </div>

            {recentNotifications.length === 0 ? (
              <div className="rounded-lg border border-dashed p-6 text-center text-sm text-muted-foreground">
                Belum ada riwayat atau jadwal pengiriman pesan.
              </div>
            ) : (
              <div className="divide-y rounded-lg border">
                {recentNotifications.map((item) => {
                  const statusInfo = STATUS_CONFIG[item.status] ?? {
                    label: item.status,
                    className: "bg-secondary text-secondary-foreground",
                  };

                  return (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-3 px-3 py-2.5 text-sm"
                    >
                      <div className="min-w-0">
                        <p className="truncate font-medium">
                          {SOURCE_LABELS[item.recipient_source] ??
                            item.recipient_source}
                        </p>
                        <p className="truncate text-xs text-muted-foreground">
                          {dateFormatter(item.scheduled_at)}
                        </p>
                      </div>
                      <Badge className={statusInfo.className}>
                        {statusInfo.label}
                      </Badge>
                    </div>
                  );
                })}
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Panduan Singkat</CardTitle>
            <CardDescription>
              Alur kerja pengiriman notifikasi honor &amp; perjadin
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {QUICK_GUIDES.map((guide) => {
              const Icon = guide.icon;
              return (
                <div key={guide.title} className="flex items-start gap-3">
                  <div className="mt-0.5 rounded-lg bg-muted p-2 text-foreground">
                    <Icon className="size-4" />
                  </div>
                  <div className="space-y-0.5">
                    <p className="text-sm font-medium">{guide.title}</p>
                    <p className="text-xs leading-relaxed text-muted-foreground">
                      {guide.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
