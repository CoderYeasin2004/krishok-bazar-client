
export type OperatorBatchStatus =
  | "open"
  | "dispatched"
  | "delivered"
  | "cancelled"

export type OperatorBatch = {
  _id: string
  cropName: string
  category: string
  title: string
  image: string
  district: string
  harvestDate: string
  totalKg: number
  availableKg: number
  pricePerKg: number
  minOrderKg: number
  deliveryCharge: number
  status: OperatorBatchStatus
  createdAt: string
}

export type OperatorMyBatchesProps = {
  batches?: OperatorBatch[]
  isLoading?: boolean
  error?: string | null
  onEdit?: (batch: OperatorBatch) => void
  onDelete?: (batchId: string) => void
  onStatusChange?: (
    batchId: string,
    status: OperatorBatchStatus,
  ) => void
}
