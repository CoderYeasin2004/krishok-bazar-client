"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  ChevronDown,
  Home,
  LogIn,
  LogOut,
  Moon,
  Pencil,
  Sun,
  User,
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
import { Spinner } from "@/components/ui/spinner"
import { toast } from "@/components/ui/toast"
import {
  authClient,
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

const navbarVariants: Variants = {
  hidden: { opacity: 0, y: -12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: easeOut },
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

const roleTranslationKeys: Record<AuthRole, TranslationKey> = {
  user: "auth.role.user",
  operator: "auth.role.operator",
  admin: "auth.role.admin",
}

function DashboardThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme()
  const { t } = useTranslation()
  const isDark = resolvedTheme === "dark"
  const iconDirection = isDark ? 1 : -1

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

function DashboardLanguageToggle({ className }: { className?: string }) {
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

function DashboardUserAvatar({
  user,
  className,
}: {
  user: AuthSessionUser
  className?: string
}) {
  const name = user.name?.trim() || ""

  return (
    <Avatar className={cn("shrink-0", className)}>
      {user.image ? (
        <AvatarImage src={user.image} alt={name} referrerPolicy="no-referrer" />
      ) : null}
      <AvatarFallback>
        <User className="size-[45%]" aria-hidden="true" />
      </AvatarFallback>
    </Avatar>
  )
}

function DashboardProfileSummary({
  user,
  role,
}: {
  user: AuthSessionUser
  role: AuthRole
}) {
  const { t } = useTranslation()
  const name = user.name?.trim() || t("nav.account")
  const email = user.email?.trim() || "—"

  return (
    <div className="flex min-w-0 items-center gap-3">
      <DashboardUserAvatar user={user} />
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold text-foreground">{name}</p>
        <p className="truncate text-xs text-muted-foreground" title={email}>
          {email}
        </p>
      </div>
      <Badge
        variant="outline"
        className="shrink-0 border-primary/20 bg-primary/10 font-medium text-primary"
      >
        {t(roleTranslationKeys[role])}
      </Badge>
    </div>
  )
}

function useDashboardLogout() {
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
  }, [isLoggingOut, router, t])

  return { isLoggingOut, logout }
}

function DashboardProfileMenu({
  user,
  className,
}: {
  user: AuthSessionUser
  className?: string
}) {
  const { t } = useTranslation()
  const role = normalizeRole(user.role)
  const { isLoggingOut, logout } = useDashboardLogout()
  const name = user.name?.trim() || t("nav.account")

  return (
    <div className={cn("flex items-center", className)}>
      <DropdownMenu>
        <DropdownMenuTrigger
          aria-label={name}
          className="flex h-10 items-center gap-1.5 rounded-full border border-border/70 bg-secondary/70 p-1 pr-2 text-foreground transition-colors duration-200 outline-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/30"
        >
          <DashboardUserAvatar user={user} />
          <ChevronDown
            className="size-4 text-muted-foreground"
            aria-hidden="true"
          />
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align="end"
          sideOffset={10}
          className="w-72 rounded-2xl p-2"
        >
          <DropdownMenuGroup>
            <DropdownMenuLabel className="p-2">
              <DashboardProfileSummary user={user} role={role} />
            </DropdownMenuLabel>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            render={<Link href="/" />}
            className="rounded-xl px-2.5 py-2.5 text-sm font-medium"
          >
            <Home className="size-4" aria-hidden="true" />
            {t("nav.home")}
          </DropdownMenuItem>
          <DropdownMenuItem
            render={<Link href="/dashboard/profile" />}
            className="rounded-xl px-2.5 py-2.5 text-sm font-medium"
          >
            <Pencil className="size-4" aria-hidden="true" />
            {t("nav.editProfile")}
          </DropdownMenuItem>
          <DropdownMenuSeparator />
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

function DashboardAuthSlot({ className }: { className?: string }) {
  const { t } = useTranslation()
  const { data: session, isPending } = authClient.useSession()

  if (isPending) {
    return (
      <div
        aria-hidden="true"
        className={cn("flex items-center gap-1.5", className)}
      >
        <div className="size-10 animate-pulse rounded-full bg-muted/60" />
      </div>
    )
  }

  const user = session?.user

  if (user) {
    return <DashboardProfileMenu user={user} className={className} />
  }

  return (
    <Button
      variant="outline"
      render={
        <MotionLink
          href="/login"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          transition={interactiveTransition}
        />
      }
      className={cn(
        "h-10 rounded-full border-primary/30 bg-transparent px-4 text-sm font-medium text-primary shadow-none transition-colors duration-200 hover:border-primary/50 hover:bg-accent hover:text-primary dark:border-primary/35 dark:bg-transparent dark:hover:bg-accent",
        className
      )}
    >
      <LogIn className="size-4" aria-hidden="true" />
      {t("nav.login")}
    </Button>
  )
}

function DashboardNavbar() {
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

            <div className="ml-auto flex items-center gap-0.5 sm:gap-2">
              <DashboardLanguageToggle />
              <DashboardThemeToggle />
              <span
                aria-hidden="true"
                className="hidden h-8 w-px shrink-0 bg-border sm:block dark:bg-primary/20"
              />
              <DashboardAuthSlot />
            </div>
          </div>
        </div>
      </motion.header>
    </MotionConfig>
  )
}

export { DashboardNavbar }
