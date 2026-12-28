/**
 * Shared types for the admin Transactions page.
 *
 * The UI is read-only and never invents values: numeric and date fields are
 * nullable so missing data is rendered as an empty placeholder.
 */

export type TransactionStatus = "VALID" | "FAILED" | "CANCELLED"

export type TransactionStatusFilter = "all" | TransactionStatus

export type AdminTransactionApiDto = {
  tranId: string
  buyerName?: string | null
  buyerEmail?: string | null
  operatorName?: string | null
  operatorEmail?: string | null
  cropName?: string | null
  amount: number | null
  cardType?: string | null
  status: TransactionStatus
  createdAt?: string | null
}

export type AdminTransactionsApiSummary = {
  totalPayments?: number | null
  validPayments?: number | null
  failedPayments?: number | null
  cancelledPayments?: number | null
  totalValidRevenue?: number | null
}

export type AdminTransactionsApiResponse = {
  success: boolean
  message?: string
  data: AdminTransactionApiDto[]
  meta?: {
    page?: number | null
    limit?: number | null
    total?: number | null
    totalPages?: number | null
  } | null
  summary?: AdminTransactionsApiSummary | null
}

export type AdminTransaction = {
  id: string
  /** Human-readable transaction reference shown in the table. */
  transactionId: string
  buyerName?: string | null
  operatorName?: string | null
  cropName?: string | null
  /** Amount in Bangladeshi Taka. */
  amount: number | null
  paymentMethod?: string | null
  status: TransactionStatus
  /** ISO timestamp or date string for when the transaction occurred. */
  date?: string | null
}

export type AdminTransactionsManagementProps = {
  /** Transactions. `null` or omitted renders a clean empty state. */
  transactions?: AdminTransaction[] | null
  /** Renders skeleton rows while the first payload is loading. */
  isLoading?: boolean
  /** Human-readable message rendered when loading transactions fails. */
  error?: string | null
  /** Total valid revenue computed from all returned transactions. */
  totalValidRevenue?: number | null
  /** Currently selected status filter. */
  statusFilter?: TransactionStatusFilter
  /** Called when the status filter changes. */
  onStatusFilterChange?: (value: TransactionStatusFilter) => void
}

export type TransactionStatusFilterProps = {
  statusFilter: TransactionStatusFilter
  onStatusFilterChange: (value: TransactionStatusFilter) => void
}

export type TransactionsTableProps = {
  transactions: AdminTransaction[]
  isLoading?: boolean
}
