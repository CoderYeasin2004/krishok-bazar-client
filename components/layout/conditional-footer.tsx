"use client"

import { usePathname } from "next/navigation"

import { Footer } from "@/components/layout/footer"

const hiddenRoutes = ["/login", "/register", "/ai-assistant"]

function isDashboardRoute(pathname: string) {
  return pathname === "/dashboard" || pathname.startsWith("/dashboard/")
}

function ConditionalFooter() {
  const pathname = usePathname()

  if (hiddenRoutes.includes(pathname) || isDashboardRoute(pathname)) {
    return null
  }

  return <Footer />
}

export { ConditionalFooter }
