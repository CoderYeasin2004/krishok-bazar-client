/**
 * Shared types for the admin All Batches page.
 *
 * The UI is read-only and never invents values: numeric and date fields are
 * nullable so missing data is rendered as an empty placeholder.
 */

export type BatchStatus = "open" | "dispatched" | "delivered" | "cancelled"

export type BatchStatusFilter = "all" | BatchStatus

export type AdminBatch = {
  id: string
  title: string
  imageUrl?: string | null
  operatorName?: string | null
  cropName?: string | null
  /** ISO date string for the planned or completed harvest date. */
  harvestDate?: string | null
  soldKg: number | null
  totalKg: number | null
  status: BatchStatus
}

export type AdminBatchesManagementProps = {
  /** Harvest batches. `null` or omitted renders a clean empty state. */
  batches?: AdminBatch[] | null
  /** Renders skeleton rows while the first payload is loading. */
  isLoading?: boolean
  /** Human-readable message rendered when loading batches fails. */
  error?: string | null
}

export type BatchStatusFilterProps = {
  statusFilter: BatchStatusFilter
  onStatusFilterChange: (value: BatchStatusFilter) => void
}

export type BatchesTableProps = {
  batches: AdminBatch[]
  isLoading?: boolean
}
