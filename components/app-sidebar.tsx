"use client"

import * as React from "react"
import {
  Image as ImageIcon,
  History,
  Heart,
  CreditCard,
} from "lucide-react"

import { NavMain } from "@/components/nav-main"
import { NavUser } from "@/components/nav-user"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar"

// Create a new component for the simple header logo
function SidebarHeaderLogo() {
  return (
    <div className="flex items-center gap-2 p-2">
      <ImageIcon className="h-6 w-6" />
      <span className="text-md font-semibold">editphotofast</span>
    </div>
  );
}

// This is sample data.
const data = {
  user: {
    name: "shadcn",
    email: "m@example.com",
    avatar: "/avatars/shadcn.jpg",
  },
  navMain: [
    {
      title: "Image",
      url: "/dashboard/edit", // Set the URL to the edit page
      icon: ImageIcon,
      isActive: true,
      items: [
        {
          title: "Edit",
          url: "/dashboard/edit", // Set the URL to the edit page
        },
      ],
    },
    {
      title: "History",
      url: "/dashboard/history", // Set the URL to the history page
      icon: History,
    },
    {
      title: "Favorites",
      url: "/dashboard/favorites", // Set the URL to the favorites page
      icon: Heart,
    },
    {
      title: "Credits",
      url: "/dashboard/credits", // Assuming you'll have a credits page
      icon: CreditCard,
    },
  ],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <SidebarHeaderLogo />
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}