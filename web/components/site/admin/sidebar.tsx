"use client";

import * as React from "react";
import {
  Building2,
  Settings2,
  SquareTerminal,
} from "lucide-react";

import { NavMain } from "@/components/site/admin/nav-main";
import { NavUser } from "@/components/site/admin/nav-user";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import Logo from "../logo";
import Link from "next/link";

const data = {
  user: {
    name: "shadcn",
    email: "m@example.com",
    avatar: "",
  },
  navMain: [
    {
      title: "Cine Management",
      url: "#",
      icon: SquareTerminal,
      isActive: true,
      items: [
        {
          title: "Movies",
          url: "/admin/movies",
        },
        {
          title: "Shows",
          url: "/admin/shows",
        },
      ],
    },
    {
      title: "Theaters",
      url: "/admin/theaters",
      icon: Building2,
      isActive: true,
      items: [
        {
          title: "Cities",
          url: "/admin/theaters/cities",
        },
        {
          title: "Theaters",
          url: "/admin/theaters",
        },
      ],
    },
    {
      title: "Settings",
      url: "#",
      icon: Settings2,
      items: [
        {
          title: "Site Settings",
          url: "#",
        }
      ],
    },
  ],
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar variant="inset" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" render={<Link href="/admin/dashboard" />}>
              <Logo href={null} />
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
    </Sidebar>
  );
}
