
"use client"

import {
  BadgeCheck,
  Ban,
  CircleX,
  Clock,
  CreditCard,
  PackageCheck,
  RotateCcw,
  ShoppingBag,
  TriangleAlert,
  Truck,
  type LucideIcon,
} from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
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
  OrderStatus,
  OrdersTableProps,
  PaymentStatus,
  UserOrder,
} from "@/lib/types/user-orders"

import { orderStatusLabels, paymentStatusLabels } from "./order-options"

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
})

const kgFormatter = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 1,
})

const bdtFormatter = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 0,
})

const tableHeadings = [
  "Batch",
  "Farm",
  "Quantity",
  "Total (BDT)",
  "Harvest Date",
  "Order Status",
  "Payment Status",
]

type StatusConfig = {
  className: string
  icon: LucideIcon
}

const defaultStatusConfig: StatusConfig = {
  className: "border-border/70 bg-muted/60 text-muted-foreground",
  icon: Clock,
}

const orderStatusConfig: Partial<Record<OrderStatus, StatusConfig>> = {
  pending: {
    className:
      "border-amber-500/20 bg-amber-500/10 text-amber-700 dark:text-amber-300",
    icon: Clock,
  },
  confirmed: {
    className: "border-primary/20 bg-primary/10 text-primary",
    icon: BadgeCheck,
  },
  dispatched: {
    className: "border-sky-500/20 bg-sky-500/10 text-sky-700 dark:text-sky-300",
    icon: Truck,
  },
  delivered: {
    className:
      "border-emerald-500/20 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
    icon: PackageCheck,
  },
  cancelled: {
    className: "border-border/70 bg-muted/60 text-muted-foreground",
    icon: Ban,
  },
  failed: {
    className: "border-destructive/20 bg-destructive/10 text-destructive",
    icon: TriangleAlert,
  },
}

const paymentStatusConfig: Partial<Record<PaymentStatus, StatusConfig>> = {
  unpaid: {
    className: "border-border/70 bg-muted/60 text-muted-foreground",
    icon: CreditCard,
  },
  pending: {
    className:
      "border-amber-500/20 bg-amber-500/10 text-amber-700 dark:text-amber-300",
    icon: Clock,
  },
  paid: {
    className:
      "border-emerald-500/20 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
    icon: BadgeCheck,
  },
  failed: {
    className: "border-destructive/20 bg-destructive/10 text-destructive",
    icon: CircleX,
  },
  refunded: {
    className: "border-sky-500/20 bg-sky-500/10 text-sky-700 dark:text-sky-300",
    icon: RotateCcw,
  },
  refund_pending: {
    className: "border-sky-500/20 bg-sky-500/10 text-sky-700 dark:text-sky-300",
    icon: RotateCcw,
  },
}

function formatDate(value?: string | null) {
  if (!value) return "—"

  const date = new Date(value)

  if (Number.isNaN(date.getTime())) return "—"

  return dateFormatter.format(date)
}

function formatQuantity(value: number | null | undefined) {
  if (value === null || value === undefined || Number.isNaN(value)) {
    return "—"
  }

  return `${kgFormatter.format(value)} kg`
}

function formatTotal(value: number | null | undefined) {
  if (value === null || value === undefined || Number.isNaN(value)) {
    return "—"
  }

  return `৳${bdtFormatter.format(value)}`
}

function getOrderKey(order: UserOrder, index: number) {
  const orderWithMongoId = order as UserOrder & {
    _id?: string | { toString(): string }
  }

  const id = order.id ?? orderWithMongoId._id

  if (id !== null && id !== undefined) {
    const normalizedId = String(id).trim()

    if (normalizedId) return normalizedId
  }

  return `order-${index}`
}

function getStatusLabel(
  labels: Record<string, string>,
  status: string | null | undefined,
) {
  if (!status) return "Unknown"

  return labels[status] ?? status.replaceAll("_", " ")
}

function BatchImage({ order }: { order: UserOrder }) {
  return (
    <Avatar className="size-12 rounded-xl after:rounded-xl">
      {order.batchImageUrl ? (
        <AvatarImage
          src={order.batchImageUrl}
          alt={order.batchTitle || "Batch image"}
          className="rounded-xl object-cover"
        />
      ) : null}

      <AvatarFallback className="rounded-xl bg-primary/10 text-primary">
        <ShoppingBag className="size-5" aria-hidden="true" />
      </AvatarFallback>
    </Avatar>
  )
}

function OrderStatusBadge({ status }: { status: OrderStatus }) {
  const normalizedStatus = String(status ?? "").toLowerCase()
  const config =
    orderStatusConfig[normalizedStatus as OrderStatus] ?? defaultStatusConfig

  const Icon = config.icon

  return (
    <Badge
      variant="outline"
      className={`gap-1 px-2 py-0.5 font-medium [&>svg]:size-3.5 ${config.className}`}
    >
      <Icon aria-hidden="true" />
      {getStatusLabel(orderStatusLabels, normalizedStatus)}
    </Badge>
  )
}

function PaymentStatusBadge({ status }: { status: PaymentStatus }) {
  const normalizedStatus = String(status ?? "").toLowerCase()
  const config =
    paymentStatusConfig[normalizedStatus as PaymentStatus] ??
    defaultStatusConfig

  const Icon = config.icon

  return (
    <Badge
      variant="outline"
      className={`gap-1 px-2 py-0.5 font-medium [&>svg]:size-3.5 ${config.className}`}
    >
      <Icon aria-hidden="true" />
      {getStatusLabel(paymentStatusLabels, normalizedStatus)}
    </Badge>
  )
}

function OrdersTableSkeleton() {
  return (
    <>
      <div className="hidden md:block">
        <Table className="min-w-[960px]">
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
                  <div className="flex items-center gap-3">
                    <Skeleton className="size-12 rounded-xl" />
                    <Skeleton className="h-4 w-32 rounded-md" />
                  </div>
                </TableCell>
                <TableCell className="px-4 py-3">
                  <Skeleton className="h-4 w-24 rounded-md" />
                </TableCell>
                <TableCell className="px-4 py-3">
                  <Skeleton className="h-4 w-16 rounded-md" />
                </TableCell>
                <TableCell className="px-4 py-3">
                  <Skeleton className="h-4 w-20 rounded-md" />
                </TableCell>
                <TableCell className="px-4 py-3">
                  <Skeleton className="h-4 w-24 rounded-md" />
                </TableCell>
                <TableCell className="px-4 py-3">
                  <Skeleton className="h-5 w-24 rounded-full" />
                </TableCell>
                <TableCell className="px-4 py-3">
                  <Skeleton className="h-5 w-20 rounded-full" />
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
            <div className="flex items-center gap-3">
              <Skeleton className="size-12 rounded-xl" />
              <div className="flex flex-1 flex-col gap-1.5">
                <Skeleton className="h-4 w-32 rounded-md" />
                <Skeleton className="h-3 w-24 rounded-md" />
              </div>
            </div>

            <div className="flex gap-2">
              <Skeleton className="h-5 w-24 rounded-full" />
              <Skeleton className="h-5 w-20 rounded-full" />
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

function OrdersTable({ orders, isLoading = false }: OrdersTableProps) {
  if (isLoading) {
    return <OrdersTableSkeleton />
  }

  return (
    <>
      <div className="hidden md:block">
        <Table className="min-w-[960px]">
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
            {orders.map((order, index) => (
              <TableRow
                key={getOrderKey(order, index)}
                className="transition-colors hover:bg-primary/[0.03]"
              >
                <TableCell className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <BatchImage order={order} />
                    <span
                      className="block max-w-[220px] truncate font-medium text-foreground"
                      title={order.batchTitle ?? undefined}
                    >
                      {order.batchTitle?.trim() || "Untitled batch"}
                    </span>
                  </div>
                </TableCell>

                <TableCell className="px-4 py-3">
                  <span
                    className="block max-w-[160px] truncate text-muted-foreground"
                    title={order.farmName ?? undefined}
                  >
                    {order.farmName?.trim() || "—"}
                  </span>
                </TableCell>

                <TableCell className="px-4 py-3 text-muted-foreground tabular-nums">
                  {formatQuantity(order.quantityKg)}
                </TableCell>

                <TableCell className="px-4 py-3 font-medium text-foreground tabular-nums">
                  {formatTotal(order.totalAmount)}
                </TableCell>

                <TableCell className="px-4 py-3 text-muted-foreground tabular-nums">
                  {formatDate(order.harvestDate)}
                </TableCell>

                <TableCell className="px-4 py-3">
                  <OrderStatusBadge status={order.status} />
                </TableCell>

                <TableCell className="px-4 py-3">
                  <PaymentStatusBadge status={order.paymentStatus} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <div className="flex flex-col gap-3 p-4 md:hidden">
        {orders.map((order, index) => (
          <article
            key={getOrderKey(order, index)}
            className="rounded-xl border border-border/70 bg-background/60 p-3.5 shadow-xs"
          >
            <div className="flex items-start gap-3">
              <BatchImage order={order} />

              <div className="min-w-0 flex-1">
                <p
                  className="truncate text-sm font-semibold text-foreground"
                  title={order.batchTitle ?? undefined}
                >
                  {order.batchTitle?.trim() || "Untitled batch"}
                </p>

                <p className="mt-0.5 truncate text-xs text-muted-foreground">
                  {order.farmName?.trim() || "—"}
                </p>

                <div className="mt-2 flex flex-wrap gap-1.5">
                  <OrderStatusBadge status={order.status} />
                  <PaymentStatusBadge status={order.paymentStatus} />
                </div>
              </div>
            </div>

            <dl className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2 border-t border-border/60 pt-3 text-xs">
              <div className="min-w-0">
                <dt className="text-muted-foreground">Quantity</dt>
                <dd className="mt-0.5 font-medium text-foreground tabular-nums">
                  {formatQuantity(order.quantityKg)}
                </dd>
              </div>

              <div className="min-w-0">
                <dt className="text-muted-foreground">Harvest Date</dt>
                <dd className="mt-0.5 font-medium text-foreground tabular-nums">
                  {formatDate(order.harvestDate)}
                </dd>
              </div>

              <div className="col-span-2 min-w-0">
                <dt className="text-muted-foreground">Total Amount (BDT)</dt>
                <dd className="mt-0.5 font-medium text-foreground tabular-nums">
                  {formatTotal(order.totalAmount)}
                </dd>
              </div>
            </dl>
          </article>
        ))}
      </div>
    </>
  )
}

export { OrdersTable }
