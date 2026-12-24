import { apiRequest } from "@/lib/core/http"
import type {
  PublicBatchDetailApiResponse,
  PublicBatchesApiResponse,
} from "@/lib/types/public-batches"

const PUBLIC_BATCHES_PATH = "/api/v1/batches/public"

function fetchPublicBatches() {
  return apiRequest<PublicBatchesApiResponse>(PUBLIC_BATCHES_PATH, {
    method: "GET",
  })
}

function fetchPublicBatchById(id: string) {
  return apiRequest<PublicBatchDetailApiResponse>(
    `${PUBLIC_BATCHES_PATH}/${encodeURIComponent(id)}`,
    {
      method: "GET",
    }
  )
}

export { fetchPublicBatchById, fetchPublicBatches }
