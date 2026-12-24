import {
  fetchPublicBatchById,
  fetchPublicBatches,
} from "@/lib/api/public-batches"
import { ApiError } from "@/lib/core/http"
import type {
  PublicBatch,
  PublicBatchApiDto,
  PublicBatchDetail,
  PublicBatchDetailApiDto,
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

function mapPublicBatchDetail(
  dto: PublicBatchDetailApiDto
): PublicBatchDetail {
  return {
    id: String(dto._id ?? dto.id ?? "").trim(),
    imageUrl: toNullableString(dto.imageUrl ?? dto.image),
    cropName: dto.cropName?.trim() || dto.title?.trim() || "",
    category: dto.category?.trim() ?? "",
    district: toNullableString(dto.district),
    operatorName: toNullableString(dto.operatorName),
    farmName: toNullableString(dto.farmName),
    totalKg: toFiniteNumberOrNull(dto.totalKg),
    availableKg: toFiniteNumberOrNull(dto.availableKg),
    pricePerKg: toFiniteNumberOrNull(dto.pricePerKg),
    harvestDate: toNullableString(dto.harvestDate),
    description: toNullableString(dto.description),
    minOrderKg: toFiniteNumberOrNull(dto.minOrderKg),
    deliveryCharge: toFiniteNumberOrNull(dto.deliveryCharge),
  }
}

async function getPublicBatches(): Promise<PublicBatch[]> {
  const response = await fetchPublicBatches()

  if (!response?.success || !Array.isArray(response.data)) {
    throw new Error(response?.message || "Failed to fetch harvest batches.")
  }

  return response.data.map(mapPublicBatch)
}

async function getPublicBatchById(
  id: string
): Promise<PublicBatchDetail | null> {
  const batchId = id.trim()

  if (!batchId) {
    return null
  }

  try {
    const response = await fetchPublicBatchById(batchId)

    if (!response?.success) {
      throw new Error(response?.message || "Failed to fetch harvest batch.")
    }

    return response.data ? mapPublicBatchDetail(response.data) : null
  } catch (caughtError) {
    if (
      caughtError instanceof ApiError &&
      (caughtError.status === 404 || caughtError.status === 400)
    ) {
      return null
    }

    throw caughtError
  }
}

export { getPublicBatchById, getPublicBatches, mapPublicBatch, mapPublicBatchDetail }
