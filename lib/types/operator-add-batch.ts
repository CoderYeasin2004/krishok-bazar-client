/**
 * Shared types for the operator Add Batch page and batch edit form.
 */

export type BatchFormValues = {
  cropId: string
  harvestDate: string
  totalKg: string
  pricePerKg: string
}

export type AddBatchFormData = BatchFormValues

export type AddBatchFormField = keyof AddBatchFormData

export type OperatorCrop = {
  id: string
  name: string
  category: string
  imageUrl: string | null
  season: string
  description: string | null
}

export type AddBatchFormProps = {
  crops?: OperatorCrop[]
  isLoadingCrops?: boolean
  cropsError?: string | null
  onRetryCrops?: () => void
  onSubmit?: (values: AddBatchFormData) => void | Promise<void>
}
