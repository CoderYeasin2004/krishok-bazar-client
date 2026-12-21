"use client"

import * as React from "react"
import { SlidersHorizontal } from "lucide-react"
import { motion } from "motion/react"

import type {
  TransactionStatusFilter as TransactionStatusFilterValue,
  TransactionStatusFilterProps,
} from "@/lib/types/admin-transactions"
import { cn } from "@/lib/utils"

import { transactionStatusOptions } from "./transaction-options"

const filterOptions: {
  value: TransactionStatusFilterValue
  label: string
}[] = [{ value: "all", label: "All" }, ...transactionStatusOptions]

function TransactionStatusFilter({
  statusFilter,
  onStatusFilterChange,
}: TransactionStatusFilterProps) {
  const indicatorId = React.useId()

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-2 text-sm font-medium text-foreground">
        <SlidersHorizontal
          className="size-4 text-muted-foreground"
          aria-hidden="true"
        />
        Status
      </div>

      <div
        role="group"
        aria-label="Filter transactions by status"
        className="flex flex-wrap gap-1 rounded-xl border border-border/70 bg-muted/40 p-1"
      >
        {filterOptions.map((option) => {
          const isActive = statusFilter === option.value

          return (
            <button
              key={option.value}
              type="button"
              onClick={() => onStatusFilterChange(option.value)}
              aria-pressed={isActive}
              className={cn(
                "relative flex h-8 flex-1 basis-[calc(50%-0.25rem)] items-center justify-center rounded-lg px-3 text-xs font-medium transition-colors duration-200 outline-none focus-visible:ring-3 focus-visible:ring-ring/30 sm:flex-none sm:basis-auto",
                isActive
                  ? "text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {isActive ? (
                <motion.span
                  aria-hidden="true"
                  layoutId={indicatorId}
                  transition={{
                    type: "spring",
                    stiffness: 380,
                    damping: 32,
                    mass: 0.7,
                  }}
                  className="absolute inset-0 rounded-lg bg-primary shadow-sm shadow-primary/25"
                />
              ) : null}
              <span className="relative z-10">{option.label}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

export { TransactionStatusFilter }
