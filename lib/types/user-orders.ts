/**
 * Shared types for the user Orders page.
 *
 * The UI is read-only and never invents values: numeric and date fields are
 * nullable so missing data is rendered as an empty placeholder.
 */

export type OrderStatus =
  | "confirmed"
  | "dispatched"
  | "delivered"
  | "cancelled"
  | "failed"
  | "pending"

export type OrderStatusFilter = "all" | OrderStatus

export type PaymentStatus =
  | "unpaid"
  | "pending"
  | "paid"
  | "failed"
  | "refunded"
  | "refund_pending"

export type UserOrder = {
  id: string
  tranId: string
  batchTitle?: string | null
  batchImageUrl?: string | null
  farmName?: string | null
  quantityKg: number | null
  /** Total order amount in Bangladeshi Taka. */
  totalAmount: number | null
  /** ISO date string for the planned or completed harvest date. */
  harvestDate?: string | null
  status: OrderStatus
  paymentStatus: PaymentStatus
}

export type UserOrdersManagementProps = {
  /** User orders. `null` or omitted renders a clean empty state. */
  orders?: UserOrder[] | null
  /** Renders skeleton rows while the first payload is loading. */
  isLoading?: boolean
  /** Human-readable message rendered when loading orders fails. */
  error?: string | null
}

export type OrderStatusFilterProps = {
  statusFilter: OrderStatusFilter
  onStatusFilterChange: (value: OrderStatusFilter) => void
}

export type OrdersTableProps = {
  orders: UserOrder[]
  isLoading?: boolean
}
