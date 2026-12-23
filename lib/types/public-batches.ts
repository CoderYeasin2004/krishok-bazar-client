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

/** Raw batch shape returned by `GET /api/v1/batches/public`. */
export type PublicBatchApiDto = {
  _id?: string | null
  id?: string | null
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

export type PublicBatchesApiResponse = {
  success: boolean
  message?: string
  data: PublicBatchApiDto[]
}
