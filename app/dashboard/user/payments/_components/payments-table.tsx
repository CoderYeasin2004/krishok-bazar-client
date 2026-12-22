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
import type {
  PaymentStatus,
  PaymentsTableProps,
  UserPayment,
} from "@/lib/types/user-payments"

import { paymentStatusLabels } from "./payment-options"

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
})

const bdtFormatter = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 0,
})

const tableHeadings = [
  "Batch / Crop",
  "Amount (BDT)",
  "Transaction ID",
  "Payment Method",
  "Status",
  "Transaction Date",
]

const statusConfig: Record<
  PaymentStatus,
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

function formatAmount(amount: number | null | undefined) {
  if (amount === null || amount === undefined || Number.isNaN(amount)) {
    return "—"
  }

  return `৳${bdtFormatter.format(amount)}`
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

function getBatchLabels(payment: UserPayment) {
  const batchTitle = payment.batchTitle?.trim() || null
  const cropName = payment.cropName?.trim() || null

  return {
    primary: cropName || batchTitle || "—",
    secondary:
      cropName && batchTitle && cropName !== batchTitle ? batchTitle : null,
  }
}

function StatusBadge({ status }: { status: PaymentStatus }) {
  const config = statusConfig[status]
  const Icon = config.icon

  return (
    <Badge
      variant="outline"
      className={`gap-1 px-2 py-0.5 font-medium [&>svg]:size-3.5 ${config.className}`}
    >
      <Icon aria-hidden="true" />
      {paymentStatusLabels[status]}
    </Badge>
  )
}

function PaymentsTableSkeleton() {
  return (
    <>
      <div className="hidden md:block">
        <Table className="min-w-[900px]">
          <TableHeader className="bg-muted/30">
            <TableRow className="hover:bg-transparent">
              {tableHeadings.map((heading) => (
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
                <TableCell className="px-4 py-3">
                  <Skeleton className="h-4 w-28 rounded-md" />
                </TableCell>
                <TableCell className="px-4 py-3">
                  <Skeleton className="h-4 w-20 rounded-md" />
                </TableCell>
                <TableCell className="px-4 py-3">
                  <Skeleton className="h-4 w-28 rounded-md" />
                </TableCell>
                <TableCell className="px-4 py-3">
                  <Skeleton className="h-4 w-20 rounded-md" />
                </TableCell>
                <TableCell className="px-4 py-3">
                  <Skeleton className="h-5 w-24 rounded-full" />
                </TableCell>
                <TableCell className="px-4 py-3">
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

function PaymentsTable({ payments, isLoading = false }: PaymentsTableProps) {
  if (isLoading) {
    return <PaymentsTableSkeleton />
  }

  return (
    <>
      <div className="hidden md:block">
        <Table className="min-w-[900px]">
          <TableHeader className="bg-muted/30">
            <TableRow className="hover:bg-transparent">
              {tableHeadings.map((heading) => (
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
            {payments.map((payment) => {
              const batchLabels = getBatchLabels(payment)

              return (
                <TableRow
                  key={payment.id}
                  className="transition-colors hover:bg-primary/[0.03]"
                >
                  <TableCell className="px-4 py-3">
                    <span
                      className="block max-w-[200px] truncate font-medium text-foreground"
                      title={batchLabels.primary}
                    >
                      {batchLabels.primary}
                    </span>
                    {batchLabels.secondary ? (
                      <span
                        className="mt-0.5 block max-w-[200px] truncate text-xs text-muted-foreground"
                        title={batchLabels.secondary}
                      >
                        {batchLabels.secondary}
                      </span>
                    ) : null}
                  </TableCell>
                  <TableCell className="px-4 py-3 font-medium text-foreground tabular-nums">
                    {formatAmount(payment.amount)}
                  </TableCell>
                  <TableCell className="px-4 py-3">
                    <span
                      className="block max-w-[180px] truncate font-mono text-xs font-medium text-foreground"
                      title={payment.transactionId ?? undefined}
                    >
                      {payment.transactionId?.trim() || "—"}
                    </span>
                  </TableCell>
                  <TableCell className="px-4 py-3 text-muted-foreground">
                    {payment.paymentMethod?.trim() || "—"}
                  </TableCell>
                  <TableCell className="px-4 py-3">
                    <StatusBadge status={payment.status} />
                  </TableCell>
                  <TableCell className="px-4 py-3 text-muted-foreground tabular-nums">
                    {formatTransactionDate(payment.date)}
                  </TableCell>
                </TableRow>
              )
            })}
          </TableBody>
        </Table>
      </div>

      <div className="flex flex-col gap-3 p-4 md:hidden">
        {payments.map((payment) => {
          const batchLabels = getBatchLabels(payment)

          return (
            <article
              key={payment.id}
              className="rounded-xl border border-border/70 bg-background/60 p-3.5 shadow-xs"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p
                    className="truncate text-sm font-semibold text-foreground"
                    title={batchLabels.primary}
                  >
                    {batchLabels.primary}
                  </p>
                  {batchLabels.secondary ? (
                    <p
                      className="mt-0.5 truncate text-xs text-muted-foreground"
                      title={batchLabels.secondary}
                    >
                      {batchLabels.secondary}
                    </p>
                  ) : null}
                  <p className="mt-1 text-xs text-muted-foreground tabular-nums">
                    {formatTransactionDate(payment.date)}
                  </p>
                </div>
                <StatusBadge status={payment.status} />
              </div>

              <dl className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2 border-t border-border/60 pt-3 text-xs">
                <div className="min-w-0">
                  <dt className="text-muted-foreground">Amount (BDT)</dt>
                  <dd className="mt-0.5 font-semibold text-foreground tabular-nums">
                    {formatAmount(payment.amount)}
                  </dd>
                </div>
                <div className="min-w-0">
                  <dt className="text-muted-foreground">Payment Method</dt>
                  <dd className="mt-0.5 truncate font-medium text-foreground">
                    {payment.paymentMethod?.trim() || "—"}
                  </dd>
                </div>
                <div className="col-span-2 min-w-0">
                  <dt className="text-muted-foreground">Transaction ID</dt>
                  <dd
                    className="mt-0.5 truncate font-mono font-medium text-foreground"
                    title={payment.transactionId ?? undefined}
                  >
                    {payment.transactionId?.trim() || "—"}
                  </dd>
                </div>
              </dl>
            </article>
          )
        })}
      </div>
    </>
  )
}

export { PaymentsTable }
