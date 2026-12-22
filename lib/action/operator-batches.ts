import {
  fetchOperatorBatches,
  fetchOperatorBatchById,
  requestCreateOperatorBatch,
  requestDeleteOperatorBatch,
  requestUpdateOperatorBatch,
} from "@/lib/api/operator-batches"
import { getAdminCrops } from "@/lib/action/admin-crops"
import type {
  BatchFormValues,
  OperatorCrop,
} from "@/lib/types/operator-add-batch"
import type {
  CreateBatchPayload,
  OperatorBatch,
  OperatorBatchApiDto,
  OperatorBatchStatus,
  UpdateBatchPayload,
} from "@/lib/types/operator-my-batches"

const BATCH_STATUSES: readonly OperatorBatchStatus[] = [
  "open",
  "closed",
  "sold_out",
]

function toFiniteNumber(value: unknown) {
  return typeof value === "number" && Number.isFinite(value) ? value : 0
}

function toNullableString(value: unknown) {
  if (typeof value !== "string") {
    return null
  }

  const trimmed = value.trim()

  return trimmed.length > 0 ? trimmed : null
}

function normalizeStatus(value: unknown): OperatorBatchStatus {
  if (typeof value !== "string") {
    return "open"
  }

  const normalized = value
    .trim()
    .toLowerCase()
    .replace(/[\s-]+/g, "_")

  return BATCH_STATUSES.includes(normalized as OperatorBatchStatus)
    ? (normalized as OperatorBatchStatus)
    : "open"
}

function mapOperatorBatch(dto: OperatorBatchApiDto): OperatorBatch {
  return {
    _id: String(dto._id ?? dto.id ?? "").trim(),
    cropId: String(dto.cropId ?? "").trim(),
    cropName: dto.cropName?.trim() ?? "",
    category: dto.category?.trim() ?? "",
    operatorId: toNullableString(dto.operatorId),
    operatorName: toNullableString(dto.operatorName),
    operatorEmail: toNullableString(dto.operatorEmail),
    farmName: toNullableString(dto.farmName),
    harvestDate: toNullableString(dto.harvestDate),
    totalKg: toFiniteNumber(dto.totalKg),
    availableKg: toFiniteNumber(dto.availableKg),
    pricePerKg: toFiniteNumber(dto.pricePerKg),
    status: normalizeStatus(dto.status),
    createdAt: toNullableString(dto.createdAt),
    updatedAt: toNullableString(dto.updatedAt),
  }
}

function assertSuccess<T extends { success: boolean; message?: string }>(
  response: T,
  fallbackMessage: string
) {
  if (!response?.success) {
    throw new Error(response?.message || fallbackMessage)
  }
}

function toBatchPayload(values: BatchFormValues): CreateBatchPayload {
  const cropId = values.cropId.trim()

  if (!cropId) {
    throw new Error("Please select a crop.")
  }

  const totalKg = Number(values.totalKg)

  if (!Number.isFinite(totalKg) || totalKg <= 0) {
    throw new Error("Total quantity must be a positive number.")
  }

  const pricePerKg = Number(values.pricePerKg)

  if (!Number.isFinite(pricePerKg) || pricePerKg <= 0) {
    throw new Error("Price per kg must be a positive number.")
  }

  const harvestDateValue = values.harvestDate.trim()
  const harvestDate = harvestDateValue
    ? new Date(harvestDateValue)
    : new Date(Number.NaN)

  if (Number.isNaN(harvestDate.getTime())) {
    throw new Error("Please enter a valid harvest date.")
  }

  return {
    cropId,
    totalKg,
    pricePerKg,
    harvestDate: harvestDate.toISOString(),
  }
}

function toDateInputValue(value: string | null) {
  if (!value) {
    return null
  }

  const date = new Date(value)

  if (Number.isNaN(date.getTime())) {
    return null
  }

  return date.toISOString().slice(0, 10)
}

function toUpdateBatchPayload(
  batch: OperatorBatch,
  values: BatchFormValues
): UpdateBatchPayload {
  const payload = toBatchPayload(values)
  const updates: UpdateBatchPayload = {}

  if (payload.cropId !== batch.cropId) {
    updates.cropId = payload.cropId
  }

  if (payload.totalKg !== batch.totalKg) {
    updates.totalKg = payload.totalKg
  }

  if (payload.pricePerKg !== batch.pricePerKg) {
    updates.pricePerKg = payload.pricePerKg
  }

  const nextHarvestDate = toDateInputValue(payload.harvestDate)
  const currentHarvestDate = toDateInputValue(batch.harvestDate)

  if (!currentHarvestDate || nextHarvestDate !== currentHarvestDate) {
    updates.harvestDate = payload.harvestDate
  }

  if (Object.keys(updates).length === 0) {
    throw new Error("Please change at least one field before saving.")
  }

  return updates
}

async function getOperatorBatches(): Promise<OperatorBatch[]> {
  const response = await fetchOperatorBatches()

  assertSuccess(response, "Failed to fetch batches.")

  if (!Array.isArray(response.data)) {
    throw new Error("Failed to fetch batches.")
  }

  return response.data.map(mapOperatorBatch)
}

async function getOperatorBatchById(id: string): Promise<OperatorBatch> {
  const response = await fetchOperatorBatchById(id)

  assertSuccess(response, "Failed to fetch batch.")

  if (!response.data) {
    throw new Error("Failed to fetch batch.")
  }

  return mapOperatorBatch(response.data)
}

async function createOperatorBatch(
  values: BatchFormValues
): Promise<OperatorBatch> {
  const response = await requestCreateOperatorBatch(toBatchPayload(values))

  assertSuccess(response, "Failed to create batch.")

  if (!response.data) {
    throw new Error("Failed to create batch.")
  }

  return mapOperatorBatch(response.data)
}

async function updateOperatorBatch(
  batch: OperatorBatch,
  values: BatchFormValues
): Promise<OperatorBatch> {
  const updates = toUpdateBatchPayload(batch, values)
  const response = await requestUpdateOperatorBatch(batch._id, updates)

  assertSuccess(response, "Failed to update batch.")

  if (!response.data) {
    throw new Error("Failed to update batch.")
  }

  return mapOperatorBatch(response.data)
}

async function removeOperatorBatch(batch: OperatorBatch): Promise<void> {
  const response = await requestDeleteOperatorBatch(batch._id)

  assertSuccess(response, "Failed to delete batch.")
}

async function getActiveOperatorCrops(): Promise<OperatorCrop[]> {
  const crops = await getAdminCrops()

  return crops
    .filter((crop) => crop.status === "active")
    .map((crop) => ({
      id: crop.id,
      name: crop.name,
      category: crop.category,
      imageUrl: crop.imageUrl ?? null,
      season: crop.season,
      description: crop.description ?? null,
    }))
}

export {
  createOperatorBatch,
  getActiveOperatorCrops,
  getOperatorBatchById,
  getOperatorBatches,
  mapOperatorBatch,
  removeOperatorBatch,
  toBatchPayload,
  updateOperatorBatch,
}
