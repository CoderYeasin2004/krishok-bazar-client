"use client"

import * as React from "react"
import { ReceiptText, SearchX, TriangleAlert, Wallet } from "lucide-react"
import { motion, type Variants } from "motion/react"

import { AdminStatCard } from "@/app/dashboard/admin/_components/admin-stat-card"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import type {
  AdminTransactionsManagementProps,
  TransactionStatusFilter as TransactionStatusFilterValue,
} from "@/lib/types/admin-transactions"

import { TransactionStatusFilter } from "./transaction-status-filter"
import { TransactionsTable } from "./transactions-table"

const easeOut: [number, number, number, number] = [0.22, 1, 0.36, 1]

const statsVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.07, delayChildren: 0.05 },
  },
}

function AdminTransactionsManagement({
  transactions = null,
  isLoading = false,
  error = null,
}: AdminTransactionsManagementProps) {
  const [statusFilter, setStatusFilter] =
    React.useState<TransactionStatusFilterValue>("all")

  const allTransactions = React.useMemo(
    () => transactions ?? [],
    [transactions]
  )

  const revenueSummary = React.useMemo(() => {
    let total = 0
    let count = 0

    for (const transaction of allTransactions) {
      if (
        transaction.status === "VALID" &&
        typeof transaction.amount === "number" &&
        Number.isFinite(transaction.amount)
      ) {
        total += transaction.amount
        count += 1
      }
    }

    return {
      total: count > 0 ? total : null,
      count,
    }
  }, [allTransactions])

  const filteredTransactions = React.useMemo(() => {
    if (statusFilter === "all") {
      return allTransactions
    }

    return allTransactions.filter(
      (transaction) => transaction.status === statusFilter
    )
  }, [allTransactions, statusFilter])

  const hasTransactions = allTransactions.length > 0
  const hasActiveFilter = statusFilter !== "all"
  const showErrorBanner = Boolean(error) && hasTransactions
  const revenueHint =
    revenueSummary.count > 0
      ? `From ${revenueSummary.count} VALID ${
          revenueSummary.count === 1 ? "transaction" : "transactions"
        }`
      : null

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
          Transactions
        </h1>
        <p className="max-w-2xl text-sm text-muted-foreground">
          Review payments and valid revenue across Krishok Bazar.
        </p>
      </motion.header>

      {showErrorBanner ? (
        <div
          role="alert"
          className="rounded-2xl border border-destructive/20 bg-destructive/5 px-4 py-3 text-sm text-destructive"
        >
          {error}
        </div>
      ) : null}

      <motion.section
        aria-label="Revenue summary"
        variants={statsVariants}
        initial="hidden"
        animate="visible"
        className="max-w-sm"
      >
        <AdminStatCard
          label="Total Valid Revenue"
          icon={Wallet}
          value={revenueSummary.total}
          format="currency"
          hint={revenueHint}
          isLoading={isLoading}
        />
      </motion.section>

      <motion.section
        aria-label="Transactions list"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: easeOut, delay: 0.12 }}
      >
        <Card className="gap-0 rounded-2xl border-0 pt-0 shadow-sm ring-1 shadow-primary/5 ring-border/70 [--card-spacing:0]">
          <div className="border-b border-border/70 p-4">
            <TransactionStatusFilter
              statusFilter={statusFilter}
              onStatusFilterChange={setStatusFilter}
            />
          </div>

          {!isLoading && hasTransactions ? (
            <div className="flex items-center justify-between gap-2 border-b border-border/70 bg-muted/20 px-4 py-2.5 text-xs text-muted-foreground">
              <span aria-live="polite">
                {filteredTransactions.length === allTransactions.length
                  ? `${allTransactions.length} ${
                      allTransactions.length === 1
                        ? "transaction"
                        : "transactions"
                    }`
                  : `Showing ${filteredTransactions.length} of ${allTransactions.length} transactions`}
              </span>
            </div>
          ) : null}

          {isLoading ? (
            <TransactionsTable transactions={[]} isLoading />
          ) : error && !hasTransactions ? (
            <div className="p-4 sm:p-6">
              <Empty className="border border-dashed border-destructive/30 bg-destructive/5 py-12">
                <EmptyHeader>
                  <EmptyMedia
                    variant="icon"
                    className="size-11 rounded-xl bg-destructive/10 text-destructive ring-1 ring-destructive/10 [&_svg:not([class*='size-'])]:size-5"
                  >
                    <TriangleAlert aria-hidden="true" />
                  </EmptyMedia>
                  <EmptyTitle className="text-sm font-semibold">
                    Unable to load transactions
                  </EmptyTitle>
                  <EmptyDescription>{error}</EmptyDescription>
                </EmptyHeader>
              </Empty>
            </div>
          ) : hasTransactions && filteredTransactions.length > 0 ? (
            <TransactionsTable transactions={filteredTransactions} />
          ) : hasTransactions && hasActiveFilter ? (
            <div className="p-4 sm:p-6">
              <Empty className="border border-dashed border-border/80 bg-muted/20 py-12">
                <EmptyHeader>
                  <EmptyMedia
                    variant="icon"
                    className="size-11 rounded-xl bg-primary/10 text-primary ring-1 ring-primary/10 [&_svg:not([class*='size-'])]:size-5"
                  >
                    <SearchX aria-hidden="true" />
                  </EmptyMedia>
                  <EmptyTitle className="text-sm font-semibold">
                    No transactions match this status
                  </EmptyTitle>
                  <EmptyDescription>
                    Try selecting a different status filter.
                  </EmptyDescription>
                </EmptyHeader>
                <EmptyContent>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => setStatusFilter("all")}
                    className="rounded-lg"
                  >
                    Clear filter
                  </Button>
                </EmptyContent>
              </Empty>
            </div>
          ) : (
            <div className="p-4 sm:p-6">
              <Empty className="border border-dashed border-border/80 bg-muted/20 py-12">
                <EmptyHeader>
                  <EmptyMedia
                    variant="icon"
                    className="size-11 rounded-xl bg-primary/10 text-primary ring-1 ring-primary/10 [&_svg:not([class*='size-'])]:size-5"
                  >
                    <ReceiptText aria-hidden="true" />
                  </EmptyMedia>
                  <EmptyTitle className="text-sm font-semibold">
                    No transactions yet
                  </EmptyTitle>
                  <EmptyDescription>
                    Payment transactions will appear here once the transactions
                    API is connected.
                  </EmptyDescription>
                </EmptyHeader>
              </Empty>
            </div>
          )}
        </Card>
      </motion.section>
    </div>
  )
}

export { AdminTransactionsManagement }
export type { AdminTransactionsManagementProps }
