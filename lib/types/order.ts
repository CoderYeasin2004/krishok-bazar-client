/**
 * Shared types for order creation and SSLCommerz payment initiation.
 *
 * Verified against backend contracts:
 * - POST /api/v1/orders requires { batchId, quantityKg, buyerPhone, deliveryDistrict, deliveryAddress }
 * - Order response: { success, message, data: Order } with tranId on data
 * - Payment initiation: { success, data: { GatewayPageURL } }
 * - Orders API: { success, data: Order[] }
 * - Payments API: { success, data: Payment[] }
 */

import type { UserOrder } from "./user-orders"
import type { UserPayment } from "./user-payments"

export type CreateOrderRequest = {
  batchId: string
  quantityKg: number
  buyerPhone: string
  deliveryDistrict: string
  deliveryAddress: string
}

export type Order = {
  id: string
  tranId: string
  quantityKg: number | null
  totalAmount: number | null
  status?: string | null
  paymentStatus?: string | null
}

export type InitiatePaymentRequest = {
  tranId: string
}

export type InitiatePaymentResponse = {
  GatewayPageURL: string
}

type ApiEnvelope<T> = {
  success: boolean
  message?: string
  data: T
}

export type OrderListResponse = ApiEnvelope<UserOrder[]>

export type PaymentListResponse = ApiEnvelope<UserPayment[]>

export { type ApiEnvelope }
