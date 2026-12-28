
import {
  fetchOperatorBatches,
  fetchOperatorBatchById,
  fetchOperatorBatchOrders,
  requestCreateOperatorBatch,
  requestDeleteOperatorBatch,
  requestUpdateOperatorBatch,
  requestUpdateOperatorBatchStatus,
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
  OperatorBatchOrder,
  OperatorBatchOrderApiDto,
  OperatorBatchOrders,
  OperatorBatchOrdersSummary,
  OperatorBatchOrdersSummaryApiDto,
  OperatorBatchPaymentStatus,
  OperatorBatchOrderStatus,
  OperatorBatchStatus,
  UpdateBatchPayload,
} from "@/lib/types/operator-my-batches"

const MIN_ORDER_KG = 10

const BATCH_STATUSES: readonly OperatorBatchStatus[] = [
  "open",
  "dispatched",
  "delivered",
  "cancelled",
  "closed",
  "sold_out",
]

function toFiniteNumber(value: unknown) {
  return typeof value === "number" && Number.isFinite(value) ? value : 0
}

function toFiniteNumberOrNull(value: unknown) {
  return typeof value === "number" && Number.isFinite(value) ? value : null
}

function normalizeStatusValue(value: unknown, fallback: string) {
  if (typeof value !== "string") {
    return fallback
  }

  const normalized = value
    .trim()
    .toLowerCase()
    .replace(/[\s-]+/g, "_")

  return normalized.length > 0 ? normalized : fallback
}

function normalizeOrderStatus(value: unknown): OperatorBatchOrderStatus {
  return normalizeStatusValue(value, "pending")
}

function normalizePaymentStatus(value: unknown): OperatorBatchPaymentStatus {
  return normalizeStatusValue(value, "pending")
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
    district: toNullableString(dto.district),
    harvestDate: toNullableString(dto.harvestDate),
    totalKg: toFiniteNumber(dto.totalKg),
    availableKg: toFiniteNumber(dto.availableKg),
    pricePerKg: toFiniteNumber(dto.pricePerKg),
    minOrderKg: toFiniteNumberOrNull(dto.minOrderKg),
    deliveryCharge: toFiniteNumberOrNull(dto.deliveryCharge),
    status: normalizeStatus(dto.status),
    createdAt: toNullableString(dto.createdAt),
    updatedAt: toNullableString(dto.updatedAt),
  }
}

function mapOperatorBatchOrder(dto: OperatorBatchOrderApiDto): OperatorBatchOrder {
  return {
    _id: String(dto._id ?? dto.id ?? "").trim(),
    buyerName: toNullableString(dto.buyerName),
    buyerPhone: toNullableString(dto.buyerPhone),
    deliveryAddress: toNullableString(dto.deliveryAddress),
    district: toNullableString(dto.district),
    quantity: toFiniteNumber(dto.quantity ?? dto.quantityKg),
    amount: toFiniteNumber(dto.amount ?? dto.totalAmount),
    orderStatus: normalizeOrderStatus(dto.orderStatus ?? dto.status),
    paymentStatus: normalizePaymentStatus(dto.paymentStatus),
    createdAt: toNullableString(dto.createdAt),
  }
}

function mapOperatorBatchOrdersSummary(
  dto: OperatorBatchOrdersSummaryApiDto | null | undefined,
  orders: OperatorBatchOrder[]
): OperatorBatchOrdersSummary {
  const fallback = orders.reduce(
    (summary, order) => {
      if (order.orderStatus === "cancelled") {
        return summary
      }

      summary.kgSold += order.quantity
      summary.revenue += order.amount

      return summary
    },
    {
      totalOrders: orders.length,
      kgSold: 0,
      kgLeft: 0,
      revenue: 0,
    }
  )

  return {
    totalOrders:
      toFiniteNumberOrNull(dto?.totalOrders) ?? fallback.totalOrders,
    kgSold: toFiniteNumberOrNull(dto?.kgSold) ?? fallback.kgSold,
    kgLeft: toFiniteNumberOrNull(dto?.kgLeft) ?? fallback.kgLeft,
    revenue: toFiniteNumberOrNull(dto?.revenue) ?? fallback.revenue,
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

  const district = values.district.trim()

  if (!district) {
    throw new Error("Please enter a district.")
  }

  const totalKg = Number(values.totalKg)

  if (!Number.isFinite(totalKg) || totalKg < MIN_ORDER_KG) {
    throw new Error(`Total quantity must be at least ${MIN_ORDER_KG} kg.`)
  }

  const pricePerKg = Number(values.pricePerKg)

  if (!Number.isFinite(pricePerKg) || pricePerKg <= 0) {
    throw new Error("Price per kg must be a positive number.")
  }

  const minOrderKg = Number(values.minOrderKg)

  if (!Number.isFinite(minOrderKg) || minOrderKg <= 0) {
    throw new Error("Minimum order must be a positive number.")
  }

  const deliveryCharge = Number(values.deliveryCharge)

  if (!Number.isFinite(deliveryCharge) || deliveryCharge < 0) {
    throw new Error("Delivery charge must be zero or a positive number.")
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
    district,
    totalKg,
    pricePerKg,
    harvestDate: harvestDate.toISOString(),
    minOrderKg,
    deliveryCharge,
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

  if (payload.district !== batch.district) {
    updates.district = payload.district
  }

  if (payload.totalKg !== batch.totalKg) {
    updates.totalKg = payload.totalKg
  }

  if (payload.pricePerKg !== batch.pricePerKg) {
    updates.pricePerKg = payload.pricePerKg
  }

  if (payload.minOrderKg !== batch.minOrderKg) {
    updates.minOrderKg = payload.minOrderKg
  }

  if (payload.deliveryCharge !== batch.deliveryCharge) {
    updates.deliveryCharge = payload.deliveryCharge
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

async function getOperatorBatchOrders(
  batchId: string
): Promise<OperatorBatchOrders> {
  const response = await fetchOperatorBatchOrders(batchId)

  assertSuccess(response, "Failed to fetch batch orders.")

  if (!response.data || !Array.isArray(response.data.orders)) {
    throw new Error("Failed to fetch batch orders.")
  }

  const orders = response.data.orders.map(mapOperatorBatchOrder)

  return {
    orders,
    summary: mapOperatorBatchOrdersSummary(response.data.summary, orders),
  }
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

async function updateOperatorBatchStatus(
  batch: OperatorBatch,
  status: OperatorBatchStatus
): Promise<OperatorBatch> {
  const response = await requestUpdateOperatorBatchStatus(batch._id, {
    status,
  })

  assertSuccess(response, "Failed to update batch status.")

  if (!response.data) {
    throw new Error("Failed to update batch status.")
  }

  return mapOperatorBatch(response.data)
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
  getOperatorBatchOrders,
  getOperatorBatches,
  mapOperatorBatch,
  removeOperatorBatch,
  toBatchPayload,
  updateOperatorBatch,
  updateOperatorBatchStatus,
}
