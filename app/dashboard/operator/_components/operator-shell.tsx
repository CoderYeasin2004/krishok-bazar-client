
"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  Layers,
  LayoutDashboard,
  Menu,
  PackagePlus,
  PanelLeftClose,
  PanelLeftOpen,
  type LucideIcon,
} from "lucide-react"
import { MotionConfig, motion } from "motion/react"
import { useState } from "react"

import { BrandMark } from "@/components/brand/logo"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { cn } from "@/lib/utils"

const operatorNavItems: {
  label: string
  href: string
  icon: LucideIcon
}[] = [
  {
    label: "Overview",
    href: "/dashboard/operator",
    icon: LayoutDashboard,
  },
  {
    label: "Add Batch",
    href: "/dashboard/operator/add-batch",
    icon: PackagePlus,
  },
  {
    label: "My Batches",
    href: "/dashboard/operator/my-batches",
    icon: Layers,
  },
]

function isActivePath(pathname: string, href: string) {
  if (href === "/dashboard/operator") {
    return pathname === href
  }

  return pathname === href || pathname.startsWith(`${href}/`)
}

function OperatorSidebarHeader({
  collapsed,
  onToggle,
}: {
  collapsed: boolean
  onToggle?: () => void
}) {
  return (
    <div
      className={cn(
        "shrink-0 border-b",
        collapsed
          ? "flex h-32 flex-col items-center gap-1 px-2 pt-3 pb-2"
          : "flex h-16 items-center justify-between px-3"
      )}
    >
      {/* Logo and Brand */}
      <div
        className={cn(
          "flex min-w-0 items-center gap-2.5",
          collapsed && "h-12 justify-center"
        )}
      >
        <BrandMark />

        {!collapsed && (
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">
              Krishok Bazar
            </p>
            <p className="text-xs text-muted-foreground">
              Operator Console
            </p>
          </div>
        )}
      </div>

      {/* Collapse / Expand Button */}
      {onToggle && (
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="size-8 shrink-0"
          onClick={onToggle}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? (
            <PanelLeftOpen className="size-4" />
          ) : (
            <PanelLeftClose className="size-4" />
          )}
        </Button>
      )}
    </div>
  )
}

function OperatorNav({
  onNavigate,
  collapsed = false,
}: {
  onNavigate?: () => void
  collapsed?: boolean
}) {
  const pathname = usePathname()

  return (
    <nav className="flex flex-col gap-1.5">
      {operatorNavItems.map((item) => {
        const active = isActivePath(pathname, item.href)
        const Icon = item.icon

        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            title={collapsed ? item.label : undefined}
            aria-current={active ? "page" : undefined}
            className={cn(
              "group relative flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-medium transition-colors",
              active
                ? "bg-primary text-primary-foreground shadow-sm"
                : "text-muted-foreground hover:bg-muted hover:text-foreground",
              collapsed && "justify-center px-2"
            )}
          >
            <Icon className="size-[18px] shrink-0" />

            {!collapsed && <span>{item.label}</span>}
          </Link>
        )
      })}
    </nav>
  )
}

export function OperatorShell({
  children,
}: {
  children: React.ReactNode
}) {
  const [collapsed, setCollapsed] = useState(false)

  const toggleSidebar = () => {
    setCollapsed((value) => !value)
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative isolate min-h-[calc(100svh-6.5rem)] bg-linear-to-b from-background via-background to-secondary/40">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-72 bg-[radial-gradient(60%_100%_at_50%_0%,var(--accent),transparent_75%)] opacity-70"
        />

        <div className="mx-auto flex w-full max-w-[86rem] gap-4 px-3 py-5 sm:px-5 lg:gap-6 lg:px-6 lg:py-8">

          {/* Desktop Sidebar */}
          <motion.aside
            animate={{ width: collapsed ? 88 : 260 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
            className="sticky top-24 hidden h-[calc(100svh-8rem)] shrink-0 flex-col overflow-hidden rounded-2xl border bg-card shadow-sm lg:flex"
          >
            <OperatorSidebarHeader
              collapsed={collapsed}
              onToggle={toggleSidebar}
            />

            {/* Navigation */}
            <div className="flex-1 overflow-y-auto p-3">
              <OperatorNav collapsed={collapsed} />
            </div>
          </motion.aside>

          {/* Main Content */}
          <div className="min-w-0 flex-1">

            {/* Mobile Navigation */}
            <div className="mb-4 flex items-center lg:hidden">
              <Sheet>
                <SheetTrigger
                  render={
                    <Button variant="outline" size="sm">
                      <Menu className="mr-2 size-4" />
                      Menu
                    </Button>
                  }
                />

                <SheetContent side="left" className="w-[280px] p-0">
                  <SheetHeader className="sr-only">
                    <SheetTitle>Operator Navigation</SheetTitle>
                    <SheetDescription>
                      Navigate your operator dashboard.
                    </SheetDescription>
                  </SheetHeader>

                  <OperatorSidebarHeader collapsed={false} />

                  <div className="p-3">
                    <OperatorNav />
                  </div>
                </SheetContent>
              </Sheet>
            </div>

            {children}
          </div>
        </div>
      </div>
    </MotionConfig>
  )
}
