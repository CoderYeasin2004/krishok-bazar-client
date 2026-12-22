import type {
  OperatorBatch,
  OperatorBatchStatus,
} from "@/lib/types/operator-my-batches"

export const operatorBatchStatusLabels: Record<OperatorBatchStatus, string> = {
  open: "Open",
  closed: "Closed",
  sold_out: "Sold Out",
}

export const operatorBatchStatusStyles: Record<OperatorBatchStatus, string> = {
  open: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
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
