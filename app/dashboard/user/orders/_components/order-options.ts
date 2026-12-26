import type {
  OrderStatus,
  PaymentStatus,
} from "@/lib/types/user-orders"

const orderStatusOptions: { value: OrderStatus; label: string }[] = [
  { value: "confirmed", label: "Confirmed" },
  { value: "dispatched", label: "Dispatched" },
  { value: "delivered", label: "Delivered" },
  { value: "cancelled", label: "Cancelled" },
  { value: "failed", label: "Failed" },
  { value: "pending", label: "Pending" },
]

const orderStatusLabels = Object.fromEntries(
  orderStatusOptions.map((option) => [option.value, option.label])
) as Record<OrderStatus, string>

const paymentStatusOptions: { value: PaymentStatus; label: string }[] = [
  { value: "unpaid", label: "Unpaid" },
  { value: "pending", label: "Pending" },
  { value: "paid", label: "Paid" },
  { value: "failed", label: "Failed" },
  { value: "refunded", label: "Refunded" },
  { value: "refund_pending", label: "Refund Pending" },
]

const paymentStatusLabels = Object.fromEntries(
  paymentStatusOptions.map((option) => [option.value, option.label])
) as Record<PaymentStatus, string>

export { orderStatusLabels, orderStatusOptions }
export { paymentStatusLabels, paymentStatusOptions }
