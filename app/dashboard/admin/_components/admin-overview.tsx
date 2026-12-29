"use client"

import { useTranslation } from "@/components/language-provider"
import { Layers, Tractor, Users, Wallet, type LucideIcon } from "lucide-react"
import { motion, type Variants } from "motion/react"

import type { AdminOverviewProps } from "@/lib/types/admin"

import { AdminStatCard } from "./admin-stat-card"
import { formatCount } from "./format"
import { RevenueAnalyticsChart } from "./revenue-analytics-chart"

const easeOut: [number, number, number, number] = [0.22, 1, 0.36, 1]

const statsVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.07, delayChildren: 0.05 },
  },
}

function pendingOperatorsHint(count: number | null | undefined, t: (key: any, params?: any) => string) {
  if (count === null || count === undefined) {
    return null
  }

  return count === 1
    ? t("dashboard.admin.pendingVerification")
    : t("dashboard.admin.pendingVerifications", { count })
}

function AdminOverview({
  data = null,
  isLoading = false,
  error = null,
}: AdminOverviewProps) {
  const { t } = useTranslation()
  const stats = data?.stats ?? null
  const revenue = data?.revenue ?? null

  const statCards: {
    label: string
    icon: LucideIcon
    value: number | null
    format: "count" | "currency"
    hint?: string | null
  }[] = [
    {
      label: t("dashboard.admin.totalUsers"),
      icon: Users,
      value: stats?.totalUsers ?? null,
      format: "count",
    },
    {
      label: t("dashboard.admin.totalOperators"),
      icon: Tractor,
      value: stats?.totalOperators ?? null,
      format: "count",
      hint: pendingOperatorsHint(stats?.pendingOperators, t),
    },
    {
      label: t("dashboard.admin.totalBatches"),
      icon: Layers,
      value: stats?.totalBatches ?? null,
      format: "count",
    },
    {
      label: t("dashboard.admin.totalRevenue"),
      icon: Wallet,
      value: stats?.totalRevenue ?? null,
      format: "currency",
    },
  ]

  return (
    <div className="flex flex-col gap-6">
      <motion.header
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: easeOut }}
        className="flex flex-col gap-1.5"
      >
          <p className="text-xs font-semibold tracking-[0.18em] text-primary/70 uppercase">
            {t("dashboard.admin.console")}
          </p>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            {t("dashboard.admin.overview")}
          </h1>
          <p className="max-w-2xl text-sm text-muted-foreground">
            {t("dashboard.admin.monitor")}
          </p>
      </motion.header>

      {error ? (
        <div
          role="alert"
          className="rounded-2xl border border-destructive/20 bg-destructive/5 px-4 py-3 text-sm text-destructive"
        >
          {error}
        </div>
      ) : null}

      <motion.section
        aria-label="Platform statistics"
        variants={statsVariants}
        initial="hidden"
        animate="visible"
        className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        {statCards.map((card) => (
          <AdminStatCard
            key={card.label}
            label={card.label}
            icon={card.icon}
            value={card.value}
            format={card.format}
            hint={card.hint}
            isLoading={isLoading}
          />
        ))}
      </motion.section>

      <RevenueAnalyticsChart
        data={revenue}
        isLoading={isLoading}
        error={error}
      />
    </div>
  )
}

export { AdminOverview }
