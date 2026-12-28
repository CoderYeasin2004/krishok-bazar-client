/**
 * Shared types for the public Harvest Batches listing page.
 *
 * Missing public batch values stay nullable so unavailable fields render as
 * placeholders instead of fabricated data.
 */

export type PublicBatch = {
  id: string
  imageUrl: string | null
  cropName: string
  category: string
  district: string | null
  operatorName: string | null
  farmName: string | null
  totalKg: number | null
  availableKg: number | null
  pricePerKg: number | null
  harvestDate: string | null
}

export type PublicBatchSort = "price-asc" | "price-desc" | "date-asc" | "date-desc"

export type PublicBatchesQuery = {
  search?: string
  category?: string
  district?: string
  sort?: PublicBatchSort
  page?: number
  limit?: number
}

export type PublicBatchesResult = {
  batches: PublicBatch[]
  total: number
  page: number
  totalPages: number
}

/** Raw batch shape returned by `GET /api/v1/batches/public`. */
export type PublicBatchApiDto = {
  _id?: string | null
  id?: string | null
  title?: string | null
  imageUrl?: string | null
  cropName?: string | null
  category?: string | null
  district?: string | null
  operatorName?: string | null
  farmName?: string | null
  totalKg?: number | null
  availableKg?: number | null
  pricePerKg?: number | null
  harvestDate?: string | null
}

export type PublicBatchDetail = PublicBatch & {
  description: string | null
  minOrderKg: number | null
  deliveryCharge: number | null
}

export type PublicBatchesApiDataDto = {
  batches: PublicBatchApiDto[]
  total: number
  page: number
  totalPages: number
}

export type PublicBatchesApiResponse = {
  success: boolean
  message?: string
  data: PublicBatchesApiDataDto
}

/** Raw batch detail shape returned by `GET /api/v1/batches/public/:id`. */
export type PublicBatchDetailApiDto = {
  _id?: string | null
  id?: string | null
  title?: string | null
  description?: string | null
  image?: string | null
  imageUrl?: string | null
  cropName?: string | null
  category?: string | null
  district?: string | null
  operatorName?: string | null
  farmName?: string | null
  totalKg?: number | null
  availableKg?: number | null
  pricePerKg?: number | null
  minOrderKg?: number | null
  deliveryCharge?: number | null
  harvestDate?: string | null
}

export type PublicBatchDetailApiResponse = {
  success: boolean
  message?: string
  data: PublicBatchDetailApiDto | null
}
