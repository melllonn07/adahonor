"use client";

import * as React from "react";

import { NavMain } from "@/components/nav-main";
import { NavUser } from "@/components/nav-user";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar";
import { MailClock, NotebookText, TerminalSquareIcon } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { NavProjects } from "./nav-projects";

// This is sample data.
const data = {
  user: {
    name: "Admin",
    email: "admin@bpsme.com",
    avatar: "/logo-adahonor2.png",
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
          title: "Translok",
          url: "/admin/translok",
        },
        {
          title: "Uang Makan",
          url: "/admin/makan-kpa",
        },
        {
          title: "Uang Honor",
          url: "/admin/honor-makan",
        },
      ],
    },
  ],

  details: [
    {
      name: "History Pesan",
      url: "/admin/notifikasi-terjadwal",
      icon: MailClock,
    },
  ],
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <Link
          href="/admin"
          className="flex gap-2 py-2 hover:bg-indigo-100 rounded-sm duration-300 transition-all"
        >
          <div className="relative aspect-square size-8 ">
            <Image
              src={"/logo-adahonor2.png"}
              alt="logo adahonor"
              fill
              className="object-cover"
            />
          </div>
          <div className="grid flex-1 text-left text-sm leading-tight">
            <span className="truncate font-medium">ADA HONOR</span>
            <span className="truncate text-xs">
              Asisten Digital Notifikasi Honor dan Perjadin
            </span>
          </div>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
        <NavProjects details={data.details} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
