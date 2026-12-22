import {
  fetchAdminCrops,
  fetchAdminCropById,
  requestCreateCrop,
  requestCropStatusUpdate,
  requestDeleteCrop,
  requestUpdateCrop,
} from "@/lib/api/admin-crops"
import type {
  AdminCrop,
  AdminCropApiDto,
  AdminCropPayload,
  CropApiCategory,
  CropCategory,
  CropFormValues,
  CropSeason,
  CropStatus,
} from "@/lib/types/admin-crops"

const CATEGORY_TO_API: Partial<Record<CropCategory, CropApiCategory>> = {
  vegetable: "Vegetable",
  fruit: "Fruit",
  grain: "Rice & Grain",
  spice: "Spice",
  fish: "Fish",
  dairy: "Honey & Dairy",
}

const CATEGORY_FROM_API: Record<string, CropCategory> = {
  fruit: "fruit",
  vegetable: "vegetable",
  "rice & grain": "grain",
  grain: "grain",
  spice: "spice",
  fish: "fish",
  "honey & dairy": "dairy",
  dairy: "dairy",
  pulse: "pulse",
  other: "other",
}

const CROP_SEASONS: readonly CropSeason[] = [
  "summer",
  "monsoon",
  "winter",
  "all-year",
]

function normalizeCategory(value: unknown): CropCategory {
  if (typeof value !== "string") {
    return "other"
  }

  const normalized = value.trim().toLowerCase()

  return CATEGORY_FROM_API[normalized] ?? "other"
}

function normalizeSeason(value: unknown): CropSeason {
  if (typeof value === "string") {
    const normalized = value.trim().toLowerCase().replace(/[\s_]+/g, "-")

    if (CROP_SEASONS.includes(normalized as CropSeason)) {
      return normalized as CropSeason
    }
  }

  return "all-year"
}

function normalizeStatus(value: unknown): CropStatus {
  return value === false ? "inactive" : "active"
}

function mapAdminCrop(dto: AdminCropApiDto): AdminCrop {
  return {
    id: String(dto._id ?? dto.id ?? "").trim(),
    name: dto.name?.trim() ?? "",
    category: normalizeCategory(dto.category),
    imageUrl: dto.image?.trim() || null,
    season: normalizeSeason(dto.season),
    description: dto.description?.trim() || null,
    status: normalizeStatus(dto.isActive),
  }
}

function toCropPayload(values: CropFormValues): AdminCropPayload {
  const category = CATEGORY_TO_API[values.category]

  if (!category) {
    throw new Error("Please choose a supported crop category.")
  }

  return {
    name: values.name.trim(),
    category,
    image: values.imageUrl.trim(),
    season: values.season,
    description: values.description.trim(),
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

async function getAdminCrops(): Promise<AdminCrop[]> {
  const response = await fetchAdminCrops()

  assertSuccess(response, "Failed to fetch crops.")

  if (!Array.isArray(response.data)) {
    throw new Error("Failed to fetch crops.")
  }

  return response.data.map(mapAdminCrop)
}

async function getAdminCropById(id: string): Promise<AdminCrop> {
  const response = await fetchAdminCropById(id)

  assertSuccess(response, "Failed to fetch crop.")

  if (!response.data) {
    throw new Error("Failed to fetch crop.")
  }

  return mapAdminCrop(response.data)
}

async function createAdminCrop(values: CropFormValues): Promise<AdminCrop> {
  const response = await requestCreateCrop(toCropPayload(values))

  assertSuccess(response, "Failed to create crop.")

  if (!response.data) {
    throw new Error("Failed to create crop.")
  }

  return mapAdminCrop(response.data)
}

async function updateAdminCrop(
  crop: AdminCrop,
  values: CropFormValues
): Promise<AdminCrop> {
  const response = await requestUpdateCrop(crop.id, toCropPayload(values))

  assertSuccess(response, "Failed to update crop.")

  if (!response.data) {
    throw new Error("Failed to update crop.")
  }

  return mapAdminCrop(response.data)
}

async function setAdminCropStatus(
  crop: AdminCrop,
  nextStatus: CropStatus
): Promise<AdminCrop> {
  const response = await requestCropStatusUpdate(crop.id, {
    isActive: nextStatus === "active",
  })

  assertSuccess(response, "Failed to update crop status.")

  if (!response.data) {
    throw new Error("Failed to update crop status.")
  }

  return mapAdminCrop(response.data)
}

async function removeAdminCrop(crop: AdminCrop): Promise<void> {
  const response = await requestDeleteCrop(crop.id)

  assertSuccess(response, "Failed to delete crop.")
}

export {
  createAdminCrop,
  getAdminCropById,
  getAdminCrops,
  mapAdminCrop,
  removeAdminCrop,
  setAdminCropStatus,
  updateAdminCrop,
}
