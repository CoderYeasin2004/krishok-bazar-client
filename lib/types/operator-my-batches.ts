
import type {
  BatchFormValues,
  OperatorCrop,
} from "@/lib/types/operator-add-batch"

export type OperatorBatchStatus =
  | "open"
  | "dispatched"
  | "delivered"
  | "cancelled"
  | "closed"
  | "sold_out"

export type OperatorBatch = {
  _id: string
  cropId: string
  cropName: string
  category: string
  operatorId: string | null
  operatorName: string | null
  operatorEmail: string | null
  farmName: string | null
  district: string | null
  harvestDate: string | null
  totalKg: number
  availableKg: number
  pricePerKg: number
  minOrderKg: number | null
  deliveryCharge: number | null
  status: OperatorBatchStatus
  createdAt: string | null
  updatedAt: string | null
}

/** Raw batch shape returned by the backend batches API. */
export type OperatorBatchApiDto = {
  _id?: string
  id?: string
  cropId?: string | null
  cropName?: string | null
  category?: string | null
  operatorId?: string | null
  operatorName?: string | null
  operatorEmail?: string | null
  farmName?: string | null
  district?: string | null
  harvestDate?: string | null
  totalKg?: number | null
  availableKg?: number | null
  pricePerKg?: number | null
  minOrderKg?: number | null
  deliveryCharge?: number | null
  status?: string | null
  createdAt?: string | null
  updatedAt?: string | null
}

export type OperatorBatchesApiResponse = {
  success: boolean
  message?: string
  data: OperatorBatchApiDto[]
}

export type OperatorBatchApiResponse = {
  success: boolean
  message?: string
  data: OperatorBatchApiDto
}

export type CreateBatchPayload = {
  cropId: string
  district: string
  totalKg: number
  pricePerKg: number
  harvestDate: string
  minOrderKg: number
  deliveryCharge: number
}

export type UpdateBatchPayload = Partial<CreateBatchPayload>

export type UpdateBatchStatusPayload = {
  status: OperatorBatchStatus
}

export type BatchStatusChangeAction = "dispatched" | "delivered" | "cancelled"

export type OperatorBatchOrderStatus =
  | "pending"
  | "confirmed"
  | "dispatched"
  | "delivered"
  | "cancelled"
  | "failed"
  | (string & {})

export type OperatorBatchPaymentStatus =
  | "pending"
  | "unpaid"
  | "paid"
  | "failed"
  | "refunded"
  | "refund_pending"
  | (string & {})

export type OperatorBatchOrder = {
  _id: string
  buyerName: string | null
  buyerPhone: string | null
  deliveryAddress: string | null
  district: string | null
  quantity: number
  amount: number
  orderStatus: OperatorBatchOrderStatus
  paymentStatus: OperatorBatchPaymentStatus
  createdAt: string | null
}

/** Raw order shape returned inside the batch orders API response. */
export type OperatorBatchOrderApiDto = {
  _id?: string
  id?: string
  buyerName?: string | null
  buyerPhone?: string | null
  deliveryAddress?: string | null
  district?: string | null
  quantity?: number | null
  quantityKg?: number | null
  amount?: number | null
  totalAmount?: number | null
  orderStatus?: string | null
  status?: string | null
  paymentStatus?: string | null
  createdAt?: string | null
}

export type OperatorBatchOrdersSummary = {
  totalOrders: number
  kgSold: number
  kgLeft: number
  revenue: number
}

export type OperatorBatchOrdersSummaryApiDto = {
  totalOrders?: number | null
  kgSold?: number | null
  kgLeft?: number | null
  revenue?: number | null
}

export type OperatorBatchOrdersApiDto = {
  orders?: OperatorBatchOrderApiDto[] | null
  summary?: OperatorBatchOrdersSummaryApiDto | null
}

export type OperatorBatchOrdersApiResponse = {
  success: boolean
  message?: string
  data: OperatorBatchOrdersApiDto
}

export type OperatorBatchOrders = {
  orders: OperatorBatchOrder[]
  summary: OperatorBatchOrdersSummary
}

export type OperatorMyBatchesProps = {
  batches?: OperatorBatch[] | null
  isLoading?: boolean
  error?: string | null
  updatingStatusBatchId?: string | null
  onRetry?: () => void
  onEdit?: (batch: OperatorBatch) => void
  onDelete?: (batch: OperatorBatch) => void
  onStatusChange?: (
    batch: OperatorBatch,
    nextStatus: BatchStatusChangeAction
  ) => void | Promise<void>
}

export type BatchEditDialogProps = {
  open: boolean
  batch: OperatorBatch | null
  crops: OperatorCrop[]
  isLoadingCrops?: boolean
  cropsError?: string | null
  onRetryCrops?: () => void
  onOpenChange: (open: boolean) => void
  onSubmit: (
    batch: OperatorBatch,
    values: BatchFormValues
  ) => void | Promise<void>
}

export type BatchDeleteDialogProps = {
  open: boolean
  batch: OperatorBatch | null
  onOpenChange: (open: boolean) => void
  onConfirm: (batch: OperatorBatch) => void | Promise<void>
}

export type BatchCancelDialogProps = {
  open: boolean
  batch: OperatorBatch | null
  onOpenChange: (open: boolean) => void
  onConfirm: (batch: OperatorBatch) => void | Promise<void>
}

export type OperatorBatchDetailsProps = {
  batchId: string
}
