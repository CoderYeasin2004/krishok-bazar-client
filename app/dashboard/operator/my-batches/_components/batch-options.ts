import type {
  BatchStatusChangeAction,
  OperatorBatch,
  OperatorBatchStatus,
} from "@/lib/types/operator-my-batches"

export const operatorBatchStatusLabels: Record<OperatorBatchStatus, string> = {
  open: "Open",
  dispatched: "Dispatched",
  delivered: "Delivered",
  cancelled: "Cancelled",
  closed: "Closed",
  sold_out: "Sold Out",
}

export const operatorBatchStatusStyles: Record<OperatorBatchStatus, string> = {
  open: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
  dispatched: "bg-blue-500/10 text-blue-700 dark:text-blue-400",
  delivered: "bg-violet-500/10 text-violet-700 dark:text-violet-400",
  cancelled: "bg-red-500/10 text-red-700 dark:text-red-400",
  closed: "bg-slate-500/10 text-slate-700 dark:text-slate-300",
  sold_out: "bg-orange-500/10 text-orange-700 dark:text-orange-400",
}

export function getOperatorBatchDisplayStatus(
  batch: Pick<OperatorBatch, "status" | "availableKg">
): OperatorBatchStatus {
  if (
    batch.status === "sold_out" ||
    (batch.status === "open" && batch.availableKg <= 0)
  ) {
    return "sold_out"
  }

  return batch.status
}

export const operatorBatchStatusSuccessTitles: Record<
  BatchStatusChangeAction,
  string
> = {
  dispatched: "Batch dispatched",
  delivered: "Batch delivered",
  cancelled: "Batch cancelled",
}

export function getOperatorBatchStatusSuccessDescription(
  status: BatchStatusChangeAction,
  cropName: string
) {
  const label = cropName || "Batch"

  if (status === "dispatched") {
    return `${label} is now marked as dispatched.`
  }

  if (status === "delivered") {
    return `${label} is now marked as delivered.`
  }

  return `${label} has been cancelled.`
}

export function formatBatchDate(value: string | null | undefined) {
  if (!value) return "—"

  const parsedDate = new Date(value)

  if (Number.isNaN(parsedDate.getTime())) return "—"

  return parsedDate.toLocaleDateString("en-BD", {
    day: "numeric",
    month: "short",
    year: "numeric",
  })
}

export function formatBatchDateTime(value: string | null | undefined) {
  if (!value) return "—"

  const parsedDate = new Date(value)

  if (Number.isNaN(parsedDate.getTime())) return "—"

  return parsedDate.toLocaleString("en-BD", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  })
}

export function formatBatchPrice(price: number) {
  if (!Number.isFinite(price)) return "—"

  return `৳${price.toLocaleString("en-BD")}`
}

export function formatOrderStatusLabel(status: string) {
  const normalized = status.trim()

  if (!normalized) {
    return "Pending"
  }

  return normalized
    .split(/[_\s-]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ")
}

export function getOperatorOrderStatusStyles(status: string) {
  switch (status) {
    case "pending":
      return "bg-amber-500/10 text-amber-700 dark:text-amber-400"
    case "confirmed":
    case "delivered":
      return "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
    case "dispatched":
      return "bg-blue-500/10 text-blue-700 dark:text-blue-400"
    case "cancelled":
    case "failed":
      return "bg-red-500/10 text-red-700 dark:text-red-400"
    default:
      return "bg-slate-500/10 text-slate-700 dark:text-slate-300"
  }
}

export function getOperatorPaymentStatusStyles(status: string) {
  switch (status) {
    case "paid":
      return "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
    case "pending":
    case "unpaid":
      return "bg-amber-500/10 text-amber-700 dark:text-amber-400"
    case "failed":
      return "bg-red-500/10 text-red-700 dark:text-red-400"
    case "refunded":
      return "bg-violet-500/10 text-violet-700 dark:text-violet-400"
    case "refund_pending":
      return "bg-blue-500/10 text-blue-700 dark:text-blue-400"
    default:
      return "bg-slate-500/10 text-slate-700 dark:text-slate-300"
  }
}
