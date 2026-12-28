"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import {
  ChevronDown,
  Home,
  Info,
  LayoutDashboard,
  Leaf,
  LogIn,
  LogOut,
  Menu,
  Moon,
  Pencil,
  Sparkles,
  Sun,
  User,
  UserPlus,
  X,
  type LucideIcon,
} from "lucide-react"
import {
  AnimatePresence,
  MotionConfig,
  motion,
  type Variants,
} from "motion/react"
import { useTheme } from "next-themes"

import { BrandLogo } from "@/components/brand/logo"
import { useTranslation } from "@/components/language-provider"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Spinner } from "@/components/ui/spinner"
import { toast } from "@/components/ui/toast"
import {
  authClient,
  getDashboardPath,
  normalizeRole,
  type AuthRole,
  type AuthSessionUser,
} from "@/lib/auth-client"
import { clearAuthToken } from "@/lib/auth-token"
import { languages, type TranslationKey } from "@/lib/i18n"
import { cn } from "@/lib/utils"

const MotionLink = motion.create(Link)

const easeOut: [number, number, number, number] = [0.22, 1, 0.36, 1]

const interactiveTransition = {
  type: "spring",
  stiffness: 420,
  damping: 32,
  mass: 0.6,
} as const

const indicatorTransition = {
  type: "spring",
  stiffness: 380,
  damping: 32,
  mass: 0.7,
} as const

const navbarVariants: Variants = {
  hidden: { opacity: 0, y: -12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: easeOut },
  },
}

const themeIconVariants: Variants = {
  enter: (direction: number) => ({
    opacity: 0,
    rotate: direction * 90,
    scale: 0.6,
  }),
  center: {
    opacity: 1,
    rotate: 0,
    scale: 1,
    transition: { duration: 0.22, ease: easeOut },
  },
  exit: (direction: number) => ({
    opacity: 0,
    rotate: direction * -90,
    scale: 0.6,
    transition: { duration: 0.16, ease: "easeIn" },
  }),
}

type NavItem = {
  labelKey: TranslationKey
  href: string
  icon: LucideIcon
  desktopIcon?: LucideIcon
}

const navItems: NavItem[] = [
  { labelKey: "nav.home", href: "/", icon: Home },
  {
    labelKey: "nav.harvestBatches",
    href: "/harvest-batches",
    icon: Leaf,
    desktopIcon: Leaf,
  },
  {
    labelKey: "nav.aiAssistant",
    href: "/ai-assistant",
    icon: Sparkles,
    desktopIcon: Sparkles,
  },
  { labelKey: "nav.about", href: "/about", icon: Info, desktopIcon: Info },
]

function isActivePath(pathname: string, href: string) {
  if (href === "/") {
    return pathname === "/"
  }

  return pathname === href || pathname.startsWith(`${href}/`)
}

function DesktopNav({ pathname }: { pathname: string }) {
  const indicatorId = React.useId()
  const { t } = useTranslation()

  return (
    <nav aria-label={t("nav.primary")} className="hidden lg:block">
      <ul className="flex items-center gap-0.5">
        {navItems.map((item) => {
          const isActive = isActivePath(pathname, item.href)
          const Icon = item.desktopIcon

          return (
            <li key={item.href}>
              <MotionLink
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                transition={interactiveTransition}
                className={cn(
                  "group inline-flex h-10 items-center gap-2 rounded-full px-3 text-sm font-medium transition-colors duration-200 outline-none focus-visible:ring-3 focus-visible:ring-ring/30",
                  isActive
                    ? "text-primary"
                    : "text-foreground/75 hover:bg-muted/70 hover:text-foreground"
                )}
              >
                {Icon ? (
                  <Icon
                    className={cn(
                      "size-4 transition-colors",
                      isActive
                        ? "text-primary"
                        : "text-foreground/60 group-hover:text-foreground"
                    )}
                    aria-hidden="true"
                  />
                ) : null}
                <span className="relative">
                  {t(item.labelKey)}
                  {isActive ? (
                    <motion.span
                      aria-hidden="true"
                      layoutId={indicatorId}
                      transition={indicatorTransition}
                      className="absolute -bottom-1 left-0 h-0.5 w-full rounded-full bg-primary"
                    />
                  ) : (
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-1 left-0 h-0.5 w-full origin-center scale-x-0 rounded-full bg-primary transition-transform duration-200 ease-out group-hover:scale-x-50"
                    />
                  )}
                </span>
              </MotionLink>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme()
  const { t } = useTranslation()
  const [mounted, setMounted] = React.useState(false)
  const isDark = mounted && resolvedTheme === "dark"
  const iconDirection = isDark ? 1 : -1

  React.useEffect(() => {
    const id = window.setTimeout(() => setMounted(true), 0)
    return () => window.clearTimeout(id)
  }, [])

  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label={t("nav.themeToggle")}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      render={
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={interactiveTransition}
        />
      }
      className={cn(
        "relative rounded-full bg-secondary text-foreground/75 transition-colors duration-200 hover:bg-accent hover:text-primary sm:size-9 dark:bg-secondary dark:hover:bg-accent",
        className
      )}
    >
      <AnimatePresence initial={false} mode="sync" custom={iconDirection}>
        {isDark ? (
          <motion.span
            key="moon"
            custom={iconDirection}
            variants={themeIconVariants}
            initial="enter"
            animate="center"
            exit="exit"
            aria-hidden="true"
            className="absolute inset-0 flex items-center justify-center"
          >
            <Moon className="size-[1.1rem]" />
          </motion.span>
        ) : (
          <motion.span
            key="sun"
            custom={iconDirection}
            variants={themeIconVariants}
            initial="enter"
            animate="center"
            exit="exit"
            aria-hidden="true"
            className="absolute inset-0 flex items-center justify-center"
          >
            <Sun className="size-[1.1rem]" />
          </motion.span>
        )}
      </AnimatePresence>
    </Button>
  )
}

function LanguageToggle({ className }: { className?: string }) {
  const { language, setLanguage, t } = useTranslation()

  return (
    <div
      role="group"
      aria-label={t("language.label")}
      className={cn(
        "inline-flex h-9 shrink-0 items-center rounded-full border border-border/70 bg-secondary p-0.5",
        className
      )}
    >
      {languages.map((code) => {
        const isActive = language === code

        return (
          <button
            key={code}
            type="button"
            lang={code}
            aria-pressed={isActive}
            aria-label={
              code === "en" ? t("language.english") : t("language.bangla")
            }
            onClick={() => setLanguage(code)}
            className={cn(
              "inline-flex h-8 items-center justify-center rounded-full px-1 text-[0.6875rem] font-semibold transition-colors duration-200 outline-none focus-visible:ring-3 focus-visible:ring-ring/30 sm:px-2.5 sm:text-xs",
              isActive
                ? "bg-primary text-primary-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            {code === "en"
              ? t("language.shortEnglish")
              : t("language.shortBangla")}
          </button>
        )
      })}
    </div>
  )
}

const roleTranslationKeys: Record<AuthRole, TranslationKey> = {
  user: "auth.role.user",
  operator: "auth.role.operator",
  admin: "auth.role.admin",
}

function UserAvatar({
  user,
  size = "default",
  className,
}: {
  user: AuthSessionUser
  size?: "default" | "sm" | "lg"
  className?: string
}) {
  const name = user.name?.trim() || ""

  return (
    <Avatar size={size} className={cn("shrink-0", className)}>
      {user.image ? (
        <AvatarImage src={user.image} alt={name} referrerPolicy="no-referrer" />
      ) : null}
      <AvatarFallback>
        <User className="size-[45%]" aria-hidden="true" />
      </AvatarFallback>
    </Avatar>
  )
}

function ProfileSummary({
  user,
  role,
  className,
}: {
  user: AuthSessionUser
  role: AuthRole
  className?: string
}) {
  const { t } = useTranslation()
  const name = user.name?.trim() || t("nav.account")

  return (
    <div className={cn("flex min-w-0 items-center gap-3", className)}>
      <UserAvatar user={user} />
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold text-foreground">{name}</p>
        {user.email ? (
          <p className="truncate text-xs text-muted-foreground">{user.email}</p>
        ) : null}
      </div>
      <Badge variant="secondary" className="shrink-0">
        {t(roleTranslationKeys[role])}
      </Badge>
    </div>
  )
}

function useLogout(onLoggedOut?: () => void) {
  const router = useRouter()
  const { t } = useTranslation()
  const [isLoggingOut, setIsLoggingOut] = React.useState(false)

  const logout = React.useCallback(async () => {
    if (isLoggingOut) {
      return
    }

    setIsLoggingOut(true)

    try {
      const { error } = await authClient.signOut()

      if (error) {
        toast.add({
          type: "error",
          title: t("toast.error"),
          description: error.message || t("auth.error.logout"),
        })
        return
      }

      clearAuthToken()
      toast.add({
        type: "success",
        title: t("toast.loggedOut"),
      })
      onLoggedOut?.()
      router.replace("/")
      router.refresh()
    } catch {
      toast.add({
        type: "error",
        title: t("toast.error"),
        description: t("toast.networkError"),
      })
    } finally {
      setIsLoggingOut(false)
    }
  }, [isLoggingOut, onLoggedOut, router, t])

  return { isLoggingOut, logout }
}

function ProfileMenu({
  user,
  className,
}: {
  user: AuthSessionUser
  className?: string
}) {
  const { t } = useTranslation()
  const role = normalizeRole(user.role)
  const dashboardPath = getDashboardPath(role)
  const { isLoggingOut, logout } = useLogout()
  const name = user.name?.trim() || t("nav.account")

  return (
    <div className={cn("flex items-center", className)}>
      <DropdownMenu>
        <DropdownMenuTrigger
          aria-label={name}
          className="flex h-10 items-center gap-1.5 rounded-full border border-border/70 bg-secondary/70 p-1 pr-2 text-foreground transition-colors duration-200 outline-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/30"
        >
          <UserAvatar user={user} />
          <ChevronDown
            className="size-4 text-muted-foreground"
            aria-hidden="true"
          />
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align="end"
          sideOffset={10}
          className="w-64 rounded-2xl p-2"
        >
          <DropdownMenuGroup>
            <DropdownMenuLabel className="p-2">
              <ProfileSummary user={user} role={role} />
            </DropdownMenuLabel>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            render={<Link href={dashboardPath} />}
            className="rounded-xl px-2.5 py-2.5 text-sm font-medium"
          >
            <LayoutDashboard className="size-4" aria-hidden="true" />
            {t("nav.dashboard")}
          </DropdownMenuItem>
          <DropdownMenuItem
            render={<Link href="/dashboard/profile" />}
            className="rounded-xl px-2.5 py-2.5 text-sm font-medium"
          >
            <Pencil className="size-4" aria-hidden="true" />
            {t("nav.editProfile")}
          </DropdownMenuItem>
          <DropdownMenuItem
            variant="destructive"
            disabled={isLoggingOut}
            onClick={() => {
              void logout()
            }}
            className="rounded-xl px-2.5 py-2.5 text-sm font-medium"
          >
            {isLoggingOut ? (
              <Spinner className="size-4" aria-hidden="true" />
            ) : (
              <LogOut className="size-4" aria-hidden="true" />
            )}
            {t("auth.logout")}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}

function MobileProfile({
  user,
  className,
  onNavigate,
}: {
  user: AuthSessionUser
  className?: string
  onNavigate?: () => void
}) {
  const { t } = useTranslation()
  const role = normalizeRole(user.role)
  const dashboardPath = getDashboardPath(role)
  const { isLoggingOut, logout } = useLogout(onNavigate)

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <div className="rounded-2xl border border-border/70 bg-card p-3">
        <ProfileSummary user={user} role={role} />
      </div>
      <Button
        nativeButton={false}
        render={<Link href={dashboardPath} onClick={onNavigate} />}
        className="h-11 w-full rounded-full text-sm font-medium shadow-sm shadow-primary/20"
      >
        <LayoutDashboard className="size-4" aria-hidden="true" />
        {t("nav.dashboard")}
      </Button>
      <Button
        variant="outline"
        disabled={isLoggingOut}
        aria-busy={isLoggingOut || undefined}
        onClick={() => {
          void logout()
        }}
        className="h-11 w-full rounded-full border-border bg-card text-foreground hover:bg-accent hover:text-primary dark:border-border dark:bg-card"
      >
        {isLoggingOut ? (
          <Spinner className="size-4" aria-hidden="true" />
        ) : (
          <LogOut className="size-4" aria-hidden="true" />
        )}
        {t("auth.logout")}
      </Button>
    </div>
  )
}

type AuthActionsProps = {
  className?: string
  stacked?: boolean
  onNavigate?: () => void
}

function AuthActions({
  className,
  stacked = false,
  onNavigate,
}: AuthActionsProps) {
  const { t } = useTranslation()
  const { data: session, isPending } = authClient.useSession()

  if (isPending) {
    return (
      <div
        aria-hidden="true"
        className={cn("flex items-center gap-1.5", className)}
      >
        {stacked ? (
          <div className="h-[8.5rem] w-full animate-pulse rounded-2xl bg-muted/60" />
        ) : (
          <div className="size-10 animate-pulse rounded-full bg-muted/60" />
        )}
      </div>
    )
  }

  const user = session?.user

  if (user) {
    return stacked ? (
      <MobileProfile
        user={user}
        className={className}
        onNavigate={onNavigate}
      />
    ) : (
      <ProfileMenu user={user} className={className} />
    )
  }

  return (
    <div className={cn("flex items-center gap-1.5", className)}>
      <Button
        nativeButton={false}
        variant="outline"
        render={
          <MotionLink
            href="/login"
            onClick={onNavigate}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={interactiveTransition}
          />
        }
        className={cn(
          "h-10 rounded-full border-primary/30 bg-transparent px-4 text-sm font-medium text-primary shadow-none transition-colors duration-200 hover:border-primary/50 hover:bg-accent hover:text-primary dark:border-primary/35 dark:bg-transparent dark:hover:bg-accent",
          stacked &&
            "h-11 w-full border-border bg-card text-foreground hover:bg-accent hover:text-primary dark:border-border dark:bg-card"
        )}
      >
        <LogIn className="size-4" aria-hidden="true" />
        {t("nav.login")}
      </Button>
      <Button
        nativeButton={false}
        render={
          <MotionLink
            href="/register"
            onClick={onNavigate}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={interactiveTransition}
          />
        }
        className={cn(
          "h-10 rounded-full px-5 text-sm font-medium shadow-sm shadow-primary/20 transition-colors duration-200 hover:bg-primary/90",
          stacked && "h-11 w-full"
        )}
      >
        <UserPlus className="size-4" aria-hidden="true" />
        {t("nav.register")}
      </Button>
    </div>
  )
}

function MobileNav({ pathname }: { pathname: string }) {
  const [open, setOpen] = React.useState(false)
  const activeIndicatorId = React.useId()
  const { t } = useTranslation()

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            render={
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={interactiveTransition}
              />
            }
            className="rounded-full text-foreground transition-colors duration-200 hover:bg-secondary sm:size-9 lg:hidden"
            aria-label={t("nav.openMenu")}
          />
        }
      >
        <Menu className="size-5" aria-hidden="true" />
      </SheetTrigger>

      <SheetContent
        open={open}
        side="right"
        showCloseButton={false}
        className="gap-0 border-border/70 bg-background p-0 data-[side=right]:w-[88%] sm:data-[side=right]:w-full sm:data-[side=right]:max-w-sm"
      >
        <SheetHeader className="flex-row items-center justify-between gap-4 border-b border-border/70 px-5 py-4">
          <SheetTitle className="sr-only">{t("nav.menuTitle")}</SheetTitle>
          <SheetDescription className="sr-only">
            {t("nav.menuDescription")}
          </SheetDescription>
          <BrandLogo size="sm" onClick={() => setOpen(false)} />
          <SheetClose
            render={
              <Button
                variant="ghost"
                size="icon"
                render={
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    transition={interactiveTransition}
                  />
                }
                className="rounded-full text-muted-foreground transition-colors duration-200 hover:bg-secondary hover:text-foreground"
                aria-label={t("nav.closeMenu")}
              />
            }
          >
            <X className="size-5" aria-hidden="true" />
          </SheetClose>
        </SheetHeader>

        <div className="flex flex-1 flex-col overflow-y-auto">
          <nav aria-label={t("nav.mobilePrimary")} className="px-3 py-5">
            <ul className="flex flex-col gap-1">
              {navItems.map((item) => {
                const isActive = isActivePath(pathname, item.href)
                const Icon = item.icon

                return (
                  <li key={item.href}>
                    <MotionLink
                      href={item.href}
                      onClick={() => setOpen(false)}
                      aria-current={isActive ? "page" : undefined}
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.98 }}
                      transition={interactiveTransition}
                      className={cn(
                        "group relative flex items-center gap-3 rounded-2xl px-3 py-3 text-[0.9375rem] font-medium transition-colors duration-200 outline-none focus-visible:ring-3 focus-visible:ring-ring/30",
                        isActive
                          ? "text-primary"
                          : "text-foreground/80 hover:bg-muted hover:text-foreground"
                      )}
                    >
                      {isActive ? (
                        <motion.span
                          aria-hidden="true"
                          layoutId={activeIndicatorId}
                          transition={indicatorTransition}
                          className="absolute inset-0 rounded-2xl bg-accent"
                        />
                      ) : null}
                      <span
                        className={cn(
                          "relative z-10 flex size-9 shrink-0 items-center justify-center rounded-full transition-colors duration-200",
                          isActive
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted text-muted-foreground group-hover:bg-background group-hover:text-primary"
                        )}
                      >
                        <Icon className="size-[1.125rem]" aria-hidden="true" />
                      </span>
                      <span className="relative z-10">{t(item.labelKey)}</span>
                      {isActive ? (
                        <span className="relative z-10 ml-auto flex items-center gap-1.5 text-xs font-medium text-primary/70">
                          <span
                            className="size-1.5 rounded-full bg-primary"
                            aria-hidden="true"
                          />
                          {t("nav.current")}
                        </span>
                      ) : null}
                    </MotionLink>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="mt-auto border-t border-border/70 bg-muted/40 px-5 py-5">
            <p className="mb-3 text-xs font-medium tracking-[0.16em] text-muted-foreground uppercase">
              {t("nav.account")}
            </p>
            <AuthActions
              stacked
              className="flex-col items-stretch gap-2 [&>*]:w-full"
              onNavigate={() => setOpen(false)}
            />
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}

function Navbar() {
  const pathname = usePathname()

  return (
    <MotionConfig reducedMotion="user">
      <motion.header
        className="sticky top-0 isolate z-50"
        variants={navbarVariants}
        initial="hidden"
        animate="visible"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
        >
          <div className="absolute inset-0 bg-linear-to-b from-accent via-background to-secondary dark:from-background dark:via-card dark:to-secondary" />
          <div className="absolute -top-20 -left-12 h-48 w-64 -rotate-[28deg] rounded-tl-full rounded-br-full bg-chart-2/25 blur-2xl dark:bg-primary/10" />
          <div className="absolute -top-16 left-24 h-36 w-44 rotate-[32deg] rounded-tr-full rounded-bl-full bg-primary/10 blur-2xl dark:bg-chart-2/10" />
          <div className="absolute -top-24 -right-10 h-52 w-64 rotate-[22deg] rounded-tr-full rounded-bl-full bg-primary/15 blur-2xl dark:bg-primary/10" />
          <div className="absolute -bottom-28 left-1/2 h-40 w-[130%] -translate-x-1/2 rounded-[100%] bg-chart-2/20 blur-3xl dark:bg-primary/10" />
          <div className="absolute right-0 -bottom-24 h-36 w-[70%] rounded-[100%] bg-primary/10 blur-3xl dark:bg-chart-2/10" />
          <div className="absolute inset-x-0 bottom-0 h-12 bg-linear-to-t from-background to-transparent" />
        </div>

        <div className="mx-auto w-full max-w-[86rem] px-3 py-3 sm:px-5 sm:py-4 lg:px-6">
          <div className="flex h-16 items-center gap-2 rounded-[1.75rem] border border-border/80 bg-card/95 px-2 shadow-lg shadow-primary/10 backdrop-blur-xl sm:h-[4.5rem] sm:gap-4 sm:rounded-[2rem] sm:px-5 lg:px-6 dark:border-primary/25">
            <BrandLogo size="sm" className="sm:hidden" />
            <BrandLogo className="hidden sm:inline-flex" />

            <span
              aria-hidden="true"
              className="hidden h-9 w-px shrink-0 bg-border lg:block dark:bg-primary/20"
            />

            <DesktopNav pathname={pathname} />

            {/* Auth slot — session-aware profile menu or Login/Register actions. */}
            <div className="ml-auto flex items-center gap-0.5 sm:gap-2">
              <LanguageToggle />
              <ThemeToggle />
              <span
                aria-hidden="true"
                className="hidden h-8 w-px shrink-0 bg-border lg:block dark:bg-primary/20"
              />
              <AuthActions className="hidden lg:flex" />
              <MobileNav pathname={pathname} />
            </div>
          </div>
        </div>
      </motion.header>
    </MotionConfig>
  )
}

export { Navbar }
