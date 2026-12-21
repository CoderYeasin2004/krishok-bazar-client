"use client"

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

function pendingOperatorsHint(count: number | null | undefined) {
  if (count === null || count === undefined) {
    return null
  }

  return count === 1
    ? "1 pending verification"
    : `${formatCount(count)} pending verifications`
}

function AdminOverview({
  data = null,
  isLoading = false,
  error = null,
}: AdminOverviewProps) {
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
      label: "Total Users",
      icon: Users,
      value: stats?.totalUsers ?? null,
      format: "count",
    },
    {
      label: "Total Operators",
      icon: Tractor,
      value: stats?.totalOperators ?? null,
      format: "count",
      hint: pendingOperatorsHint(stats?.pendingOperators),
    },
    {
      label: "Total Batches",
      icon: Layers,
      value: stats?.totalBatches ?? null,
      format: "count",
    },
    {
      label: "Total Revenue",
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
          Admin Console
        </p>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          Overview
        </h1>
        <p className="max-w-2xl text-sm text-muted-foreground">
          Monitor users, batches and revenue across Krishok Bazar.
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
