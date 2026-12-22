"use client"

import {
  PackageCheck,
  ShoppingBag,
  Wallet,
  Weight,
  type LucideIcon,
} from "lucide-react"
import { MotionConfig, motion, type Variants } from "motion/react"

import type { UserOverviewProps } from "@/lib/types/user"

import { UserStatCard } from "./user-stat-card"

const easeOut: [number, number, number, number] = [0.22, 1, 0.36, 1]

const statsVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.07, delayChildren: 0.05 },
  },
}

function UserOverview({
  data = null,
  isLoading = false,
  error = null,
}: UserOverviewProps) {
  const stats = data?.stats ?? null

  const statCards: {
    label: string
    icon: LucideIcon
    value: number | null
    format: "count" | "weight" | "currency"
    hint?: string | null
  }[] = [
    {
      label: "Total Orders",
      icon: ShoppingBag,
      value: stats?.totalOrders ?? null,
      format: "count",
    },
    {
      label: "Active Orders",
      icon: PackageCheck,
      value: stats?.activeOrders ?? null,
      format: "count",
      hint: "Confirmed + dispatched",
    },
    {
      label: "Total Kg Purchased",
      icon: Weight,
      value: stats?.totalKgPurchased ?? null,
      format: "weight",
    },
    {
      label: "Total Spent (BDT)",
      icon: Wallet,
      value: stats?.totalSpent ?? null,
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
            User Dashboard
          </p>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Overview
          </h1>
          <p className="max-w-2xl text-sm text-muted-foreground">
            Track your orders, purchases and spending across Krishok Bazar.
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
          aria-label="Your order statistics"
          variants={statsVariants}
          initial="hidden"
          animate="visible"
          className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
        >
          {statCards.map((card) => (
            <UserStatCard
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
      </div>
    </MotionConfig>
  )
}

export { UserOverview }
