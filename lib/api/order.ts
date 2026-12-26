import { apiRequest } from "@/lib/core/http"
import type { UserOrder } from "@/lib/types/user-orders"
import type { UserPayment } from "@/lib/types/user-payments"
import type {
  CreateOrderRequest,
  InitiatePaymentRequest,
  InitiatePaymentResponse,
  Order,
  OrderListResponse,
  PaymentListResponse,
} from "@/lib/types/order"

const ORDERS_PATH = "/api/v1/orders"

async function createOrder(
  request: CreateOrderRequest
): Promise<{ tranId: string }> {
  const response = await apiRequest<ApiEnvelope<Order>>(
    ORDERS_PATH,
    { method: "POST", json: request }
  )

  if (!response.success) {
    throw new Error(response.message || "Failed to create order.")
  }

  return { tranId: response.data.tranId }
}

async function initiatePayment(
  request: InitiatePaymentRequest
): Promise<InitiatePaymentResponse> {
  const response = await apiRequest<ApiEnvelope<InitiatePaymentResponse>>(
    `${ORDERS_PATH}/payment/initiate`,
    { method: "POST", json: request }
  )

  if (!response.success) {
    throw new Error(response.message || "Failed to initiate payment.")
  }

  return response.data
}

async function fetchMyOrders(): Promise<UserOrder[]> {
  const response = await apiRequest<OrderListResponse>(
    `${ORDERS_PATH}/my`,
    { method: "GET" }
  )

  if (!response.success) {
    throw new Error(response.message || "Failed to fetch orders.")
  }

  return response.data
}

async function fetchMyPayments(): Promise<UserPayment[]> {
  type RawPayment = {
    _id: { toString(): string } | string
    tranId: string
    cardType?: string | null
    createdAt?: Date | string | null
    amount?: number | null
    cropName?: string | null
    status: "VALID" | "FAILED" | "CANCELLED"
  }

  const response = await apiRequest<ApiEnvelope<RawPayment[]>>(
    "/api/v1/payments/my",
    { method: "GET" }
  )

  if (!response.success) {
    throw new Error(response.message || "Failed to fetch payments.")
  }

  return response.data.map((raw) => ({
    id: typeof raw._id === "object" ? raw._id.toString() : String(raw._id),
    transactionId: raw.tranId ?? null,
    batchTitle: null,
    cropName: raw.cropName ?? null,
    amount: raw.amount ?? null,
    paymentMethod: raw.cardType ?? null,
    status: raw.status,
    date: raw.createdAt ? new Date(raw.createdAt).toISOString() : null,
  }))
}

type ApiEnvelope<T> = {
  success: boolean
  message?: string
  data: T
}

export { createOrder, fetchMyOrders, fetchMyPayments, initiatePayment }
