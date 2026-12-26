import { apiRequest } from "@/lib/core/http"
import type {
  AdminBatchesApiResponse,
  AdminBatchApiDto,
} from "@/lib/types/admin-batches"

const BATCHES_PATH = "/api/v1/admin/batches"

type FetchAdminBatchesParams = {
  status?: string | null
  page?: number
  limit?: number
}

async function fetchAdminBatches({
  status,
  page = 1,
  limit = 10,
}: FetchAdminBatchesParams = {}) {
  return apiRequest<AdminBatchesApiResponse>(BATCHES_PATH, {
    method: "GET",
    query: {
      status: status ?? undefined,
      page,
      limit,
    },
  })
}

export type { AdminBatchApiDto }
export { fetchAdminBatches, type FetchAdminBatchesParams }
