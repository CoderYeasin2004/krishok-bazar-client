import { apiRequest } from "@/lib/core/http"
import type {
  PublicBatchDetailApiResponse,
  PublicBatchesApiResponse,
  PublicBatchesQuery,
} from "@/lib/types/public-batches"

const PUBLIC_BATCHES_PATH = "/api/v1/batches/public"

function fetchPublicBatches(query: PublicBatchesQuery = {}) {
  return apiRequest<PublicBatchesApiResponse>(PUBLIC_BATCHES_PATH, {
    method: "GET",
    auth: false,
    query: {
      search: query.search,
      category: query.category,
      district: query.district,
      sort: query.sort,
      page: query.page,
      limit: query.limit,
    },
  })
}

function fetchPublicBatchById(id: string) {
  return apiRequest<PublicBatchDetailApiResponse>(
    `${PUBLIC_BATCHES_PATH}/${encodeURIComponent(id)}`,
    {
      method: "GET",
      auth: false,
    }
  )
}

export { fetchPublicBatchById, fetchPublicBatches }
