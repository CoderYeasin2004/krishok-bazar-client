import { apiRequest } from "@/lib/core/http"
import type { PublicBatchesApiResponse } from "@/lib/types/public-batches"

const PUBLIC_BATCHES_PATH = "/api/v1/batches/public"

function fetchPublicBatches() {
  return apiRequest<PublicBatchesApiResponse>(PUBLIC_BATCHES_PATH, {
    method: "GET",
  })
}

export { fetchPublicBatches }
