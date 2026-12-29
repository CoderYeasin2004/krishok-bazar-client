"use client"

import { useTranslation } from "@/components/language-provider"
import {
  Layers,
  PackageOpen,
  RotateCcw,
  ShieldAlert,
  Wallet,
  Weight,
  type LucideIcon,
} from "lucide-react"
import { MotionConfig, motion, type Variants } from "motion/react"

import type { OperatorOverviewProps } from "@/lib/types/operator"

import { OperatorStatCard } from "./operator-stat-card"

const easeOut: [number, number, number, number] = [0.22, 1, 0.36, 1]

const statsVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.07, delayChildren: 0.05 },
  },
}

function OperatorOverview({
  data = null,
  isLoading = false,
  error = null,
  onRetry,
}: OperatorOverviewProps) {
  const { t } = useTranslation()
  const stats = data?.stats ?? null
  const isUnverified = data?.isVerified === false

  const statCards: {
    label: string
    icon: LucideIcon
    value: number | null
    format: "count" | "weight" | "currency"
  }[] = [
    {
      label: t("dashboard.operator.totalBatches"),
      icon: Layers,
      value: stats?.totalBatches ?? null,
      format: "count",
    },
    {
      label: t("dashboard.operator.openBatches"),
      icon: PackageOpen,
      value: stats?.openBatches ?? null,
      format: "count",
    },
    {
      label: t("dashboard.operator.totalKgSold"),
      icon: Weight,
      value: stats?.totalKgSold ?? null,
      format: "weight",
    },
    {
      label: t("dashboard.operator.totalRevenue"),
      icon: Wallet,
      value: stats?.totalRevenue ?? null,
      format: "currency",
    },
  ]

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex flex-col gap-6">
        <motion.header
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: easeOut }}
          className="flex flex-col gap-1.5"
        >
          <p className="text-xs font-semibold tracking-[0.18em] text-primary/70 uppercase">
            {t("dashboard.operator.console")}
          </p>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            {t("dashboard.operator.overview")}
          </h1>
          <p className="max-w-2xl text-sm text-muted-foreground">
            {t("dashboard.operator.welcomeBack")}
          </p>
        </motion.header>

        {error ? (
          <div
            role="alert"
            className="flex flex-col gap-3 rounded-2xl border border-destructive/20 bg-destructive/5 px-4 py-3 text-sm text-destructive sm:flex-row sm:items-center sm:justify-between"
          >
            <span>{error}</span>

            {onRetry ? (
              <button
                type="button"
                onClick={onRetry}
                className="inline-flex h-8 w-fit shrink-0 items-center justify-center gap-1.5 rounded-lg border border-destructive/20 bg-background/60 px-3 text-xs font-medium transition-colors hover:bg-destructive/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-destructive"
              >
                <RotateCcw className="size-3.5" aria-hidden="true" />
                {t("dashboard.operator.tryAgain")}
              </button>
            ) : null}
          </div>
        ) : null}

        {isUnverified ? (
          <motion.div
            role="status"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: easeOut }}
            className="flex items-start gap-3 rounded-2xl border border-amber-500/25 bg-amber-500/10 px-4 py-3.5 text-sm text-amber-950 dark:text-amber-100"
          >
            <ShieldAlert
              className="mt-0.5 size-5 shrink-0 text-amber-600 dark:text-amber-400"
              aria-hidden="true"
            />
            <div className="flex flex-col gap-1">
              <p className="font-semibold">
                {t("dashboard.operator.verificationPending")}
              </p>
              <p className="text-amber-900/80 dark:text-amber-100/80">
                {t("dashboard.operator.verificationMessage")}
              </p>
            </div>
          </motion.div>
        ) : null}

        <motion.section
          aria-label="Operator statistics"
          variants={statsVariants}
          initial="hidden"
          animate="visible"
          className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
        >
          {statCards.map((card) => (
            <OperatorStatCard
              key={card.label}
              label={card.label}
              icon={card.icon}
              value={card.value}
              format={card.format}
              isLoading={isLoading}
            />
          ))}
        </motion.section>
      </div>
    </MotionConfig>
  )
}

export { OperatorOverview }
