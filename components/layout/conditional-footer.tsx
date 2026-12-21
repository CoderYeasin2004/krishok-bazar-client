"use client"

import { usePathname } from "next/navigation"

import { Footer } from "@/components/layout/footer"

const hiddenRoutes = ["/login", "/register"]

function ConditionalFooter() {
  const pathname = usePathname()

  if (hiddenRoutes.includes(pathname)) {
    return null
  }

  return <Footer />
}

export { ConditionalFooter }
