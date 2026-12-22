import { apiRequest } from "@/lib/core/http"
import type {
  CreateBatchPayload,
  OperatorBatchApiResponse,
  OperatorBatchesApiResponse,
  OperatorBatchOrdersApiResponse,
  UpdateBatchPayload,
  UpdateBatchStatusPayload,
} from "@/lib/types/operator-my-batches"

const BATCHES_PATH = "/api/v1/batches"

function fetchOperatorBatches() {
  return apiRequest<OperatorBatchesApiResponse>(BATCHES_PATH, {
    method: "GET",
  })
}

function fetchOperatorBatchById(id: string) {
  return apiRequest<OperatorBatchApiResponse>(
    `${BATCHES_PATH}/${encodeURIComponent(id)}`,
    {
      method: "GET",
    }
  )
}

function fetchOperatorBatchOrders(id: string) {
  return apiRequest<OperatorBatchOrdersApiResponse>(
    `${BATCHES_PATH}/${encodeURIComponent(id)}/orders`,
    {
      method: "GET",
    }
  )
}

function requestCreateOperatorBatch(payload: CreateBatchPayload) {
  return apiRequest<OperatorBatchApiResponse>(BATCHES_PATH, {
    method: "POST",
    json: payload,
  })
}

function requestUpdateOperatorBatch(
  id: string,
  payload: UpdateBatchPayload
) {
  return apiRequest<OperatorBatchApiResponse>(
    `${BATCHES_PATH}/${encodeURIComponent(id)}`,
    {
      method: "PATCH",
      json: payload,
    }
  )
}

function requestUpdateOperatorBatchStatus(
  id: string,
  payload: UpdateBatchStatusPayload
) {
  return apiRequest<OperatorBatchApiResponse>(
    `${BATCHES_PATH}/${encodeURIComponent(id)}/status`,
    {
      method: "PATCH",
      json: payload,
    }
  )
}

function requestDeleteOperatorBatch(id: string) {
  return apiRequest<OperatorBatchApiResponse>(
    `${BATCHES_PATH}/${encodeURIComponent(id)}`,
    {
      method: "DELETE",
    }
  )
}

export {
  fetchOperatorBatches,
  fetchOperatorBatchById,
  fetchOperatorBatchOrders,
  requestCreateOperatorBatch,
  requestUpdateOperatorBatch,
  requestUpdateOperatorBatchStatus,
  requestDeleteOperatorBatch,
}
