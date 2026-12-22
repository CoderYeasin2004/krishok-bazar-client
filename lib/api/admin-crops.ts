import { apiRequest } from "@/lib/core/http"
import type {
  AdminCropApiResponse,
  AdminCropPayload,
  AdminCropStatusPayload,
  AdminCropsApiResponse,
} from "@/lib/types/admin-crops"

const CROPS_PATH = "/api/v1/crops"

function fetchAdminCrops() {
  return apiRequest<AdminCropsApiResponse>(CROPS_PATH, {
    method: "GET",
  })
}

function fetchAdminCropById(id: string) {
  return apiRequest<AdminCropApiResponse>(
    `${CROPS_PATH}/${encodeURIComponent(id)}`,
    {
      method: "GET",
    }
  )
}

function requestCreateCrop(payload: AdminCropPayload) {
  return apiRequest<AdminCropApiResponse>(CROPS_PATH, {
    method: "POST",
    json: payload,
  })
}

function requestUpdateCrop(id: string, payload: AdminCropPayload) {
  return apiRequest<AdminCropApiResponse>(
    `${CROPS_PATH}/${encodeURIComponent(id)}`,
    {
      method: "PATCH",
      json: payload,
    }
  )
}

function requestCropStatusUpdate(
  id: string,
  payload: AdminCropStatusPayload
) {
  return apiRequest<AdminCropApiResponse>(
    `${CROPS_PATH}/${encodeURIComponent(id)}/status`,
    {
      method: "PATCH",
      json: payload,
    }
  )
}

function requestDeleteCrop(id: string) {
  return apiRequest<AdminCropApiResponse>(
    `${CROPS_PATH}/${encodeURIComponent(id)}`,
    {
      method: "DELETE",
    }
  )
}

export {
  fetchAdminCrops,
  fetchAdminCropById,
  requestCreateCrop,
  requestUpdateCrop,
  requestCropStatusUpdate,
  requestDeleteCrop,
}
