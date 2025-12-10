"use client"
import { useState, useEffect } from "react"
import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarHeader } from "@/components/ui/sidebar"
import Image from "next/image"
import WorkspaceHistory from "./WorkspaceHistory"
import SideBarFooter from "./SideBarFooter"
import Emailimg from "./EmailImg"
import { useTheme } from "next-themes"

function AppSideBar() {
  const { resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const logoSrc = mounted ? (resolvedTheme === "dark" ? "/logo-dark.png" : "/logo_light.png") : "/logo_light.png"

  return (
    <Sidebar>
      <SidebarHeader className="relative p-0 bg-white dark:bg-gray-900">
        <Image
          className="absolute top-[-15px] left-[20px] object-contain"
          src={logoSrc || "/placeholder.svg"}
          alt="logo"
          width={100}
          height={30}
        />
      </SidebarHeader>
      <SidebarContent className="pt-[40px] mt-14 p-2">
        <SidebarGroup>
          <WorkspaceHistory />
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SideBarFooter />
        <Emailimg />
      </SidebarFooter>
    </Sidebar>
  )
}

export default AppSideBar
