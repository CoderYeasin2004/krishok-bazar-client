import type {
  BatchFormValues,
  OperatorCrop,
} from "@/lib/types/operator-add-batch"

export type OperatorBatchStatus = "open" | "closed" | "sold_out"

export type OperatorBatch = {
  _id: string
  cropId: string
  cropName: string
  category: string
  operatorId: string | null
  operatorName: string | null
  operatorEmail: string | null
  farmName: string | null
  harvestDate: string | null
  totalKg: number
  availableKg: number
  pricePerKg: number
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
  harvestDate?: string | null
  totalKg?: number | null
  availableKg?: number | null
  pricePerKg?: number | null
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
  totalKg: number
  pricePerKg: number
  harvestDate: string
}

export type UpdateBatchPayload = Partial<CreateBatchPayload>

export type OperatorMyBatchesProps = {
  batches?: OperatorBatch[] | null
  isLoading?: boolean
  error?: string | null
  onRetry?: () => void
  onEdit?: (batch: OperatorBatch) => void
  onDelete?: (batch: OperatorBatch) => void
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

export type OperatorBatchDetailsProps = {
  batchId: string
}
