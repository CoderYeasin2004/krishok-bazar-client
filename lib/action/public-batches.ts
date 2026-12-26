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
  PublicBatchesQuery,
  PublicBatchesResult,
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
    cropName: dto.cropName?.trim() || dto.title?.trim() || "",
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

async function getPublicBatches(
  query: PublicBatchesQuery = {}
): Promise<PublicBatchesResult> {
  const response = await fetchPublicBatches(query)
  const data = response?.data

  if (!response?.success || !data || !Array.isArray(data.batches)) {
    throw new Error(response?.message || "Failed to fetch harvest batches.")
  }

  const total = toFiniteNumberOrNull(data.total) ?? 0
  const page = toFiniteNumberOrNull(data.page) ?? 1
  const totalPages = toFiniteNumberOrNull(data.totalPages) ?? 0

  return {
    batches: data.batches.map(mapPublicBatch),
    total,
    page,
    totalPages,
  }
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
