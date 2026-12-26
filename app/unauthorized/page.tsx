
"use client"

import Link from "next/link"
import { motion } from "motion/react"
import {
  ArrowRight,
  Home,
  LayoutDashboard,
  LockKeyhole,
  ShieldAlert,
} from "lucide-react"

import { authClient, getDashboardPath, normalizeRole } from "@/lib/auth-client"
import { useLanguage } from "@/components/language-provider"

export default function UnauthorizedPage() {
  const { t } = useLanguage()
  const { data: session, isPending } = authClient.useSession()

  const user = session?.user
  const dashboardPath = user
    ? getDashboardPath(normalizeRole(user.role))
    : "/login"

  const primaryLabel = isPending
    ? t("states.unauthorized.checking")
    : user
      ? t("states.unauthorized.dashboard")
      : t("states.unauthorized.login")

  const primaryHref = isPending ? undefined : dashboardPath

  return (
    <main className="relative isolate flex min-h-[calc(100svh-6.5rem)] items-center justify-center overflow-hidden px-4 py-16 sm:px-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute left-1/2 top-1/2 size-[min(80vw,34rem)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute left-[12%] top-[18%] size-32 rounded-full bg-muted/50 blur-3xl" />
        <div className="absolute bottom-[12%] right-[10%] size-40 rounded-full bg-primary/5 blur-3xl" />
      </div>

      <motion.section
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        className="mx-auto flex w-full max-w-xl flex-col items-center text-center"
      >
        <motion.div
          initial={{ scale: 0.85, rotate: -8 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{
            duration: 0.65,
            delay: 0.12,
            type: "spring",
            stiffness: 150,
            damping: 15,
          }}
          className="relative mb-8 flex size-36 items-center justify-center sm:size-40"
        >
          <div className="absolute inset-0 rounded-[2.5rem] border border-destructive/15 bg-destructive/5 rotate-6" />
          <div className="absolute inset-2 rounded-[2rem] border border-border/70 bg-card shadow-xl shadow-black/5" />

          <ShieldAlert
            aria-hidden="true"
            className="relative size-16 text-destructive sm:size-[4.5rem]"
            strokeWidth={1.35}
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.55, duration: 0.3 }}
            className="absolute -bottom-2 -right-2 flex size-11 items-center justify-center rounded-2xl border border-border bg-background shadow-lg"
          >
            <LockKeyhole
              aria-hidden="true"
              className="size-5 text-muted-foreground"
            />
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-4 inline-flex items-center gap-2 rounded-full border border-destructive/20 bg-destructive/5 px-4 py-1.5 text-xs font-semibold tracking-[0.16em] text-destructive"
        >
          <span className="size-1.5 rounded-full bg-destructive" />
          {t("states.unauthorized.eyebrow")}
        </motion.div>

        <p className="mb-2 text-sm font-semibold tracking-[0.25em] text-muted-foreground">
          403
        </p>

        <h1 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          {t("states.unauthorized.title")}
        </h1>

        <p className="mt-4 max-w-md text-pretty text-sm leading-7 text-muted-foreground sm:text-base">
          {t("states.unauthorized.description")}
        </p>

        <p className="mt-3 max-w-sm text-pretty text-xs leading-6 text-muted-foreground/80 sm:text-sm">
          {t("states.unauthorized.note")}
        </p>

        <div className="mt-9 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
          {isPending ? (
            <button
              type="button"
              disabled
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground opacity-70 sm:w-auto"
            >
              {primaryLabel}
            </button>
          ) : (
            <Link
              href={primaryHref ?? "/login"}
              className="group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/15 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-primary/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:w-auto"
            >
              <LayoutDashboard aria-hidden="true" className="size-4" />
              {primaryLabel}
              <ArrowRight
                aria-hidden="true"
                className="size-4 transition-transform group-hover:translate-x-1"
              />
            </Link>
          )}

          <Link
            href="/"
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-border bg-background px-6 text-sm font-semibold text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:w-auto"
          >
            <Home aria-hidden="true" className="size-4" />
            {t("states.unauthorized.home")}
          </Link>
        </div>

        <div className="mt-12 flex items-center gap-2 text-xs text-muted-foreground">
          <span className="size-1.5 rounded-full bg-primary/60" />
          <span>Krishok Bazar</span>
          <span className="text-border">·</span>
          <span>{t("states.unauthorized.footer")}</span>
        </div>
      </motion.section>
    </main>
  )
}
