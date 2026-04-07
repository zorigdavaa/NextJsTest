"use client";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupItem,
} from "@/components/ui/sidebar";
import Link from "next/link";

export function AppSidebar() {
  return (
    <Sidebar>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupItem>
            <Link href="/">Dashboard</Link>
          </SidebarGroupItem>
          <SidebarGroupItem>
            <Link href="/users">Users</Link>
          </SidebarGroupItem>
          <SidebarGroupItem>
            <Link href="/devices">Devices</Link>
          </SidebarGroupItem>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}