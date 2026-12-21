"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  Layers,
  LayoutDashboard,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  ReceiptText,
  ShieldCheck,
  Sprout,
  Users,
  X,
  type LucideIcon,
} from "lucide-react"
import {
  AnimatePresence,
  MotionConfig,
  motion,
  type Variants,
} from "motion/react"

import { BrandMark } from "@/components/brand/logo"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { cn } from "@/lib/utils"

const easeOut: [number, number, number, number] = [0.22, 1, 0.36, 1]

const indicatorTransition = {
  type: "spring",
  stiffness: 380,
  damping: 32,
  mass: 0.7,
} as const

const MotionLink = motion.create(Link)

type AdminNavItem = {
  label: string
  href: string
  icon: LucideIcon
}

const adminNavItems: AdminNavItem[] = [
  { label: "Overview", href: "/dashboard/admin", icon: LayoutDashboard },
  {
    label: "Users Management",
    href: "/dashboard/admin/users",
    icon: Users,
  },
  {
    label: "Crop Management",
    href: "/dashboard/admin/crops",
    icon: Sprout,
  },
  { label: "All Batches", href: "/dashboard/admin/batches", icon: Layers },
  {
    label: "Transactions",
    href: "/dashboard/admin/transactions",
    icon: ReceiptText,
  },
]

const labelVariants: Variants = {
  hidden: { opacity: 0, x: -6 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.18, ease: easeOut },
  },
  exit: { opacity: 0, x: -6, transition: { duration: 0.12 } },
}

function isActivePath(pathname: string, href: string) {
  if (href === "/dashboard/admin") {
    return pathname === href
  }

  return pathname === href || pathname.startsWith(`${href}/`)
}

function useActiveAdminItem() {
  const pathname = usePathname()

  return React.useMemo(() => {
    const matched = adminNavItems.find((item) =>
      isActivePath(pathname, item.href)
    )

    return {
      pathname,
      activeItem: matched ?? adminNavItems[0],
    }
  }, [pathname])
}

function AdminSidebarHeader({
  collapsed,
  onToggle,
}: {
  collapsed: boolean
  onToggle: () => void
}) {
  return (
    <div
      className={cn(
        "flex items-center gap-2 border-b border-border/70 px-3 py-4",
        collapsed && "flex-col gap-2"
      )}
    >
      <BrandMark size={collapsed ? 32 : 36} className="shrink-0" />

      <AnimatePresence initial={false}>
        {collapsed ? null : (
          <motion.div
            key="identity"
            variants={labelVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="min-w-0 flex-1"
          >
            <p className="truncate text-sm font-semibold tracking-[-0.01em] text-foreground">
              Krishok Bazar
            </p>
            <p className="mt-0.5 flex items-center gap-1 text-[0.6875rem] font-medium tracking-[0.16em] text-primary/70 uppercase">
              <ShieldCheck className="size-3" aria-hidden="true" />
              Admin
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <Button
        variant="ghost"
        size="icon-sm"
        onClick={onToggle}
        aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        aria-expanded={!collapsed}
        className={cn(
          "shrink-0 rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground",
          collapsed ? "mx-auto" : "ml-auto"
        )}
      >
        {collapsed ? (
          <PanelLeftOpen className="size-4" aria-hidden="true" />
        ) : (
          <PanelLeftClose className="size-4" aria-hidden="true" />
        )}
      </Button>
    </div>
  )
}

function AdminDesktopNav({ collapsed }: { collapsed: boolean }) {
  const { pathname } = useActiveAdminItem()
  const indicatorId = React.useId()

  return (
    <nav
      aria-label="Admin sections"
      className="flex flex-1 flex-col gap-1 overflow-x-hidden overflow-y-auto px-3 py-4"
    >
      {adminNavItems.map((item) => {
        const isActive = isActivePath(pathname, item.href)
        const Icon = item.icon

        return (
          <MotionLink
            key={item.href}
            href={item.href}
            aria-current={isActive ? "page" : undefined}
            aria-label={collapsed ? item.label : undefined}
            title={collapsed ? item.label : undefined}
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.985 }}
            transition={{ type: "spring", stiffness: 420, damping: 30 }}
            className={cn(
              "group relative flex items-center gap-3 rounded-xl py-2.5 text-sm font-medium transition-colors duration-200 outline-none focus-visible:ring-3 focus-visible:ring-ring/30",
              collapsed ? "justify-center px-0" : "px-2.5",
              isActive
                ? "text-primary"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            {isActive ? (
              <motion.span
                aria-hidden="true"
                layoutId={indicatorId}
                transition={indicatorTransition}
                className="absolute inset-0 rounded-xl bg-accent"
              />
            ) : (
              <span
                aria-hidden="true"
                className="absolute inset-0 rounded-xl bg-muted/60 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
              />
            )}

            <span
              className={cn(
                "relative z-10 flex shrink-0 items-center justify-center rounded-lg transition-colors duration-200",
                collapsed ? "size-10" : "size-8",
                isActive
                  ? "bg-primary text-primary-foreground shadow-sm shadow-primary/25"
                  : "bg-muted/70 text-muted-foreground group-hover:bg-background group-hover:text-primary"
              )}
            >
              <Icon className="size-[1.125rem]" aria-hidden="true" />
            </span>

            <AnimatePresence initial={false}>
              {collapsed ? null : (
                <motion.span
                  key="label"
                  variants={labelVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className="relative z-10 truncate"
                >
                  {item.label}
                </motion.span>
              )}
            </AnimatePresence>
          </MotionLink>
        )
      })}
    </nav>
  )
}

function AdminSidebarFooter({ collapsed }: { collapsed: boolean }) {
  return (
    <div
      className={cn(
        "border-t border-border/70 px-3 py-3",
        collapsed && "flex justify-center"
      )}
    >
      <div
        className={cn(
          "flex items-center gap-2 rounded-xl bg-muted/50 px-2.5 py-2 text-xs text-muted-foreground",
          collapsed && "justify-center px-0"
        )}
      >
        <ShieldCheck
          className="size-4 shrink-0 text-primary/70"
          aria-hidden="true"
        />
        <AnimatePresence initial={false}>
          {collapsed ? null : (
            <motion.span
              key="footer-label"
              variants={labelVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="truncate font-medium"
            >
              Administrator access
            </motion.span>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

function AdminMobileNav() {
  const { pathname, activeItem } = useActiveAdminItem()
  const [open, setOpen] = React.useState(false)
  const indicatorId = React.useId()

  return (
    <div className="flex items-center gap-2 lg:hidden">
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger
          render={
            <Button
              variant="outline"
              size="icon"
              className="size-10 shrink-0 rounded-xl border-border/70 bg-card text-foreground"
              aria-label="Open admin navigation"
            />
          }
        >
          <Menu className="size-5" aria-hidden="true" />
        </SheetTrigger>

        <SheetContent
          open={open}
          side="left"
          showCloseButton={false}
          className="w-[82%] max-w-xs gap-0 border-border/70 bg-background p-0"
        >
          <SheetHeader className="flex-row items-center justify-between gap-3 border-b border-border/70 px-4 py-4">
            <div className="flex min-w-0 items-center gap-2">
              <BrandMark size={32} className="shrink-0" />
              <div className="min-w-0">
                <SheetTitle className="truncate text-sm">
                  Krishok Bazar
                </SheetTitle>
                <SheetDescription className="flex items-center gap-1 text-[0.6875rem] font-medium tracking-[0.16em] text-primary/70 uppercase">
                  <ShieldCheck className="size-3" aria-hidden="true" />
                  Admin
                </SheetDescription>
              </div>
            </div>
            <SheetClose
              render={
                <Button
                  variant="ghost"
                  size="icon-sm"
                  className="rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"
                  aria-label="Close admin navigation"
                />
              }
            >
              <X className="size-4" aria-hidden="true" />
            </SheetClose>
          </SheetHeader>

          <nav
            aria-label="Admin sections"
            className="flex-1 overflow-y-auto px-3 py-4"
          >
            <ul className="flex flex-col gap-1">
              {adminNavItems.map((item) => {
                const isActive = isActivePath(pathname, item.href)
                const Icon = item.icon

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      aria-current={isActive ? "page" : undefined}
                      className={cn(
                        "group relative flex items-center gap-3 rounded-xl px-2.5 py-2.5 text-sm font-medium transition-colors duration-200 outline-none focus-visible:ring-3 focus-visible:ring-ring/30",
                        isActive
                          ? "text-primary"
                          : "text-muted-foreground hover:text-foreground"
                      )}
                    >
                      {isActive ? (
                        <motion.span
                          aria-hidden="true"
                          layoutId={indicatorId}
                          transition={indicatorTransition}
                          className="absolute inset-0 rounded-xl bg-accent"
                        />
                      ) : null}
                      <span
                        className={cn(
                          "relative z-10 flex size-9 shrink-0 items-center justify-center rounded-lg transition-colors duration-200",
                          isActive
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted/70 text-muted-foreground group-hover:bg-background group-hover:text-primary"
                        )}
                      >
                        <Icon className="size-[1.125rem]" aria-hidden="true" />
                      </span>
                      <span className="relative z-10 truncate">
                        {item.label}
                      </span>
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="border-t border-border/70 px-4 py-4">
            <div className="flex items-center gap-2 rounded-xl bg-muted/50 px-3 py-2.5 text-xs text-muted-foreground">
              <ShieldCheck
                className="size-4 shrink-0 text-primary/70"
                aria-hidden="true"
              />
              <span className="font-medium">Administrator access</span>
            </div>
          </div>
        </SheetContent>
      </Sheet>

      <div className="min-w-0">
        <p className="truncate text-sm font-semibold text-foreground">
          Krishok Bazar Admin
        </p>
        <p className="truncate text-xs text-muted-foreground">
          {activeItem.label}
        </p>
      </div>
    </div>
  )
}

function AdminShell({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = React.useState(false)

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative isolate min-h-[calc(100svh-6.5rem)] bg-linear-to-b from-background via-background to-secondary/40">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-72 bg-[radial-gradient(60%_100%_at_50%_0%,var(--accent),transparent_75%)] opacity-70"
        />

        <div className="mx-auto flex w-full max-w-[86rem] flex-col gap-4 px-3 py-5 sm:px-5 lg:flex-row lg:gap-6 lg:px-6 lg:py-8">
          <AdminMobileNav />

          <motion.aside
            initial={false}
            animate={{ width: collapsed ? 88 : 272 }}
            transition={{ duration: 0.28, ease: easeOut }}
            className="sticky top-[6.5rem] hidden h-[calc(100svh-6.5rem)] shrink-0 lg:block"
          >
            <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-border/70 bg-card/90 shadow-sm shadow-primary/5 backdrop-blur">
              <AdminSidebarHeader
                collapsed={collapsed}
                onToggle={() => setCollapsed((value) => !value)}
              />
              <AdminDesktopNav collapsed={collapsed} />
              <AdminSidebarFooter collapsed={collapsed} />
            </div>
          </motion.aside>

          <div className="min-w-0 flex-1">{children}</div>
        </div>
      </div>
    </MotionConfig>
  )
}

export { AdminShell }
