"use client"

import { usePathname } from "next/navigation"

import { DashboardNavbar } from "@/components/layout/dashboard-navbar"
import { Navbar } from "@/components/layout/navbar"

function isDashboardRoute(pathname: string) {
  return pathname === "/dashboard" || pathname.startsWith("/dashboard/")
}

function SiteNavbar() {
  const pathname = usePathname()

  if (isDashboardRoute(pathname)) {
    return <DashboardNavbar />
  }

  return <Navbar />
}

export { SiteNavbar }
