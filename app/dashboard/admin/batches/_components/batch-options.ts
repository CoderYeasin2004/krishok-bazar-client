import type { BatchStatus } from "@/lib/types/admin-batches"

const batchStatusOptions: { value: BatchStatus; label: string }[] = [
  { value: "open", label: "Open" },
  { value: "dispatched", label: "Dispatched" },
  { value: "delivered", label: "Delivered" },
  { value: "cancelled", label: "Cancelled" },
]

const batchStatusLabels = Object.fromEntries(
  batchStatusOptions.map((option) => [option.value, option.label])
) as Record<BatchStatus, string>

export { batchStatusLabels, batchStatusOptions }
