"use client"

import { BadgeCheck, Ban, CircleX, type LucideIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { formatBdt } from "@/app/dashboard/admin/_components/format"
import type {
  TransactionsTableProps,
  TransactionStatus,
} from "@/lib/types/admin-transactions"

import { transactionStatusLabels } from "./transaction-options"

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
})

const statusConfig: Record<
  TransactionStatus,
  { className: string; icon: LucideIcon }
> = {
  VALID: {
    className: "border-primary/20 bg-primary/10 text-primary",
    icon: BadgeCheck,
  },
  FAILED: {
    className: "border-destructive/20 bg-destructive/10 text-destructive",
    icon: CircleX,
  },
  CANCELLED: {
    className:
      "border-amber-500/20 bg-amber-500/10 text-amber-700 dark:text-amber-300",
    icon: Ban,
  },
}

function formatTransactionDate(value?: string | null) {
  if (!value) {
    return "—"
  }

  const date = new Date(value)

  if (Number.isNaN(date.getTime())) {
    return "—"
  }

  return dateFormatter.format(date)
}

function formatAmount(amount: number | null | undefined) {
  if (amount === null || amount === undefined || Number.isNaN(amount)) {
    return "—"
  }

  return formatBdt(amount)
}

function StatusBadge({ status }: { status: TransactionStatus }) {
  const config = statusConfig[status]
  const Icon = config.icon

  return (
    <Badge
      variant="outline"
      className={`gap-1 px-2 py-0.5 font-medium [&>svg]:size-3.5 ${config.className}`}
    >
      <Icon aria-hidden="true" />
      {transactionStatusLabels[status]}
    </Badge>
  )
}

function TransactionsTableSkeleton() {
  return (
    <>
      <div className="hidden md:block">
        <Table className="w-full table-fixed">
          <TableHeader className="bg-muted/30">
            <TableRow className="hover:bg-transparent">
              {[
                "Transaction ID",
                "Buyer",
                "Operator",
                "Crop",
                "Amount (BDT)",
                "Payment Method",
                "Status",
                "Date",
              ].map((heading) => (
                <TableHead
                  key={heading}
                  className="h-11 px-4 text-xs font-semibold tracking-wide text-muted-foreground uppercase"
                >
                  {heading}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {Array.from({ length: 5 }).map((_, index) => (
              <TableRow key={index} className="hover:bg-transparent">
                <TableCell className="min-w-0 px-4 py-3">
                  <Skeleton className="h-4 w-28 rounded-md" />
                </TableCell>
                <TableCell className="min-w-0 px-4 py-3">
                  <Skeleton className="h-4 w-24 rounded-md" />
                </TableCell>
                <TableCell className="min-w-0 px-4 py-3">
                  <Skeleton className="h-4 w-24 rounded-md" />
                </TableCell>
                <TableCell className="min-w-0 px-4 py-3">
                  <Skeleton className="h-4 w-20 rounded-md" />
                </TableCell>
                <TableCell className="min-w-0 px-4 py-3">
                  <Skeleton className="h-4 w-20 rounded-md" />
                </TableCell>
                <TableCell className="min-w-0 px-4 py-3">
                  <Skeleton className="h-4 w-20 rounded-md" />
                </TableCell>
                <TableCell className="min-w-0 px-4 py-3">
                  <Skeleton className="h-5 w-24 rounded-full" />
                </TableCell>
                <TableCell className="min-w-0 px-4 py-3">
                  <Skeleton className="h-4 w-24 rounded-md" />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <div className="flex flex-col gap-3 p-4 md:hidden">
        {Array.from({ length: 3 }).map((_, index) => (
          <div
            key={index}
            className="flex flex-col gap-3 rounded-xl border border-border/70 bg-background/60 p-3.5"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex flex-col gap-1.5">
                <Skeleton className="h-4 w-28 rounded-md" />
                <Skeleton className="h-3 w-20 rounded-md" />
              </div>
              <Skeleton className="h-5 w-24 rounded-full" />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <Skeleton className="h-8 rounded-lg" />
              <Skeleton className="h-8 rounded-lg" />
            </div>
          </div>
        ))}
      </div>
    </>
  )
}

function TransactionsTable({
  transactions,
  isLoading = false,
}: TransactionsTableProps) {
  if (isLoading) {
    return <TransactionsTableSkeleton />
  }

  return (
    <>
      <div className="hidden md:block">
        <Table className="w-full table-fixed">
          <TableHeader className="bg-muted/30">
            <TableRow className="hover:bg-transparent">
               <TableHead className="h-11 px-4 text-xs font-semibold tracking-wide text-muted-foreground uppercase w-[16%]">
                 Transaction ID
               </TableHead>
               <TableHead className="h-11 px-4 text-xs font-semibold tracking-wide text-muted-foreground uppercase w-[14%]">
                 Buyer
               </TableHead>
               <TableHead className="h-11 px-4 text-xs font-semibold tracking-wide text-muted-foreground uppercase w-[14%]">
                 Operator
               </TableHead>
               <TableHead className="h-11 px-4 text-xs font-semibold tracking-wide text-muted-foreground uppercase w-[12%]">
                 Crop
               </TableHead>
               <TableHead className="h-11 px-4 text-xs font-semibold tracking-wide text-muted-foreground uppercase w-[10%]">
                 Amount (BDT)
               </TableHead>
               <TableHead className="h-11 px-4 text-xs font-semibold tracking-wide text-muted-foreground uppercase w-[12%]">
                 Payment Method
               </TableHead>
               <TableHead className="h-11 px-4 text-xs font-semibold tracking-wide text-muted-foreground uppercase w-[12%]">
                 Status
               </TableHead>
               <TableHead className="h-11 px-4 text-xs font-semibold tracking-wide text-muted-foreground uppercase w-[10%]">
                 Date
               </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {transactions.map((transaction) => (
              <TableRow
                key={transaction.id}
                className="transition-colors hover:bg-primary/[0.03]"
              >
                <TableCell className="min-w-0 px-4 py-3">
                  <span
                    className="block max-w-[180px] truncate font-mono text-xs font-medium text-foreground"
                    title={transaction.transactionId}
                  >
                    {transaction.transactionId || "—"}
                  </span>
                </TableCell>
                <TableCell className="min-w-0 px-4 py-3">
                  <span
                    className="block max-w-[180px] truncate text-muted-foreground"
                    title={transaction.buyerName ?? undefined}
                  >
                    {transaction.buyerName?.trim() || "—"}
                  </span>
                </TableCell>
                <TableCell className="min-w-0 px-4 py-3">
                  <span
                    className="block max-w-[180px] truncate text-muted-foreground"
                    title={transaction.operatorName ?? undefined}
                  >
                    {transaction.operatorName?.trim() || "—"}
                  </span>
                </TableCell>
                <TableCell className="min-w-0 px-4 py-3">
                  <span
                    className="block max-w-[160px] truncate text-muted-foreground"
                    title={transaction.cropName ?? undefined}
                  >
                    {transaction.cropName?.trim() || "—"}
                  </span>
                </TableCell>
                <TableCell className="min-w-0 px-4 py-3 font-medium text-foreground tabular-nums">
                  <span className="block truncate">{formatAmount(transaction.amount)}</span>
                </TableCell>
                <TableCell className="min-w-0 px-4 py-3 text-muted-foreground">
                  <span className="block truncate" title={transaction.paymentMethod ?? undefined}>
                    {transaction.paymentMethod?.trim() || "N/A"}
                  </span>
                </TableCell>
                <TableCell className="min-w-0 px-4 py-3">
                  <StatusBadge status={transaction.status} />
                </TableCell>
                <TableCell className="min-w-0 px-4 py-3 text-muted-foreground tabular-nums">
                  <span className="block truncate">{formatTransactionDate(transaction.date)}</span>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <div className="flex flex-col gap-3 p-4 md:hidden">
        {transactions.map((transaction) => (
          <article
            key={transaction.id}
            className="rounded-xl border border-border/70 bg-background/60 p-3.5 shadow-xs"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p
                  className="truncate font-mono text-xs font-semibold text-foreground"
                  title={transaction.transactionId}
                >
                  {transaction.transactionId || "—"}
                </p>
                <p className="mt-1 text-xs text-muted-foreground tabular-nums">
                  {formatTransactionDate(transaction.date)}
                </p>
              </div>
              <StatusBadge status={transaction.status} />
            </div>

            <dl className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2 border-t border-border/60 pt-3 text-xs">
              <div className="min-w-0">
                <dt className="text-muted-foreground">Buyer</dt>
                <dd className="mt-0.5 truncate font-medium text-foreground">
                  {transaction.buyerName?.trim() || "—"}
                </dd>
              </div>
              <div className="min-w-0">
                <dt className="text-muted-foreground">Operator</dt>
                <dd className="mt-0.5 truncate font-medium text-foreground">
                  {transaction.operatorName?.trim() || "—"}
                </dd>
              </div>
              <div className="min-w-0">
                <dt className="text-muted-foreground">Crop</dt>
                <dd className="mt-0.5 truncate font-medium text-foreground">
                  {transaction.cropName?.trim() || "—"}
                </dd>
              </div>
              <div className="min-w-0">
                <dt className="text-muted-foreground">Payment Method</dt>
                <dd className="mt-0.5 truncate font-medium text-foreground">
                  {transaction.paymentMethod?.trim() || "N/A"}
                </dd>
              </div>
              <div className="col-span-2 min-w-0">
                <dt className="text-muted-foreground">Amount (BDT)</dt>
                <dd className="mt-0.5 font-semibold text-foreground tabular-nums">
                  {formatAmount(transaction.amount)}
                </dd>
              </div>
            </dl>
          </article>
        ))}
      </div>
    </>
  )
}

export { TransactionsTable }
