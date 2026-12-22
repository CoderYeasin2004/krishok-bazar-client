/**
 * Shared types for the user Payment History page.
 *
 * The UI is read-only and never invents values: numeric and date fields are
 * nullable so missing data is rendered as an empty placeholder.
 */

export type PaymentStatus = "VALID" | "FAILED" | "CANCELLED"

export type PaymentStatusFilter = "all" | PaymentStatus

export type UserPayment = {
  id: string
  /** Human-readable transaction reference shown in the table. */
  transactionId?: string | null
  batchTitle?: string | null
  cropName?: string | null
  /** Amount in Bangladeshi Taka. */
  amount: number | null
  paymentMethod?: string | null
  status: PaymentStatus
  /** ISO timestamp or date string for when the payment occurred. */
  date?: string | null
}

export type UserPaymentsManagementProps = {
  /** Payment records. `null` or omitted renders a clean empty state. */
  payments?: UserPayment[] | null
  /** Renders skeleton rows while the first payload is loading. */
  isLoading?: boolean
  /** Human-readable message rendered when loading payments fails. */
  error?: string | null
}

export type PaymentStatusFilterProps = {
  statusFilter: PaymentStatusFilter
  onStatusFilterChange: (value: PaymentStatusFilter) => void
}

export type PaymentsTableProps = {
  payments: UserPayment[]
  isLoading?: boolean
}
