import { fetchPublicBatches } from "@/lib/api/public-batches"
import type {
  PublicBatch,
  PublicBatchApiDto,
} from "@/lib/types/public-batches"

function toFiniteNumberOrNull(value: unknown) {
  return typeof value === "number" && Number.isFinite(value) ? value : null
}

function toNullableString(value: unknown) {
  if (typeof value !== "string") {
    return null
  }

  const trimmed = value.trim()

  return trimmed.length > 0 ? trimmed : null
}

function mapPublicBatch(dto: PublicBatchApiDto): PublicBatch {
  return {
    id: String(dto._id ?? dto.id ?? "").trim(),
    imageUrl: toNullableString(dto.imageUrl),
    cropName: dto.cropName?.trim() ?? "",
    category: dto.category?.trim() ?? "",
    district: toNullableString(dto.district),
    operatorName: toNullableString(dto.operatorName),
    farmName: toNullableString(dto.farmName),
    totalKg: toFiniteNumberOrNull(dto.totalKg),
    availableKg: toFiniteNumberOrNull(dto.availableKg),
    pricePerKg: toFiniteNumberOrNull(dto.pricePerKg),
    harvestDate: toNullableString(dto.harvestDate),
  }
}

async function getPublicBatches(): Promise<PublicBatch[]> {
  const response = await fetchPublicBatches()

  if (!response?.success || !Array.isArray(response.data)) {
    throw new Error(response?.message || "Failed to fetch harvest batches.")
  }

  return response.data.map(mapPublicBatch)
}

export { getPublicBatches, mapPublicBatch }
