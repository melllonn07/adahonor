"use client";

import * as React from "react";

import { NavMain } from "@/components/nav-main";
import { NavProjects } from "@/components/nav-projects";
import { NavUser } from "@/components/nav-user";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar";
import {
  FrameIcon,
  MapIcon,
  PieChartIcon,
  TerminalSquareIcon,
} from "lucide-react";
import Link from "next/link";

// This is sample data.
const data = {
  user: {
    name: "Admin",
    email: "admin@bpsme.com",
    avatar: "/avatars/shadcn.jpg",
  },
  navMain: [
    {
      title: "Kategori",
      url: "#",
      icon: <TerminalSquareIcon />,
      isActive: true,
      items: [
        {
          title: "Gaji Pokok",
          url: "/admin/gaji-pokok",
        },
        {
          title: "Tunjangan",
          url: "/admin/tunjangan",
        },
        {
          title: "Dinas Luar (DL)",
          url: "/admin/dinas-luar",
        },
      ],
    },
  ],
  projects: [
    {
      name: "Gaji Pokok",
      url: "#",
      icon: <FrameIcon />,
    },
    {
      name: "Tunjangan",
      url: "#",
      icon: <PieChartIcon />,
    },
    {
      name: "Dinas Luar (DL)",
      url: "#",
      icon: <MapIcon />,
    },
  ],
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <Link href="/admin" className="flex gap-2 py-2">
          <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
            Logo
          </div>
          <div className="grid flex-1 text-left text-sm leading-tight">
            <span className="truncate font-medium">BPS Muara Enim</span>
            <span className="truncate text-xs">Aplikasi Notifikasi</span>
          </div>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
        <NavProjects projects={data.projects} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
