import { apiRequest } from "@/lib/core/http"
import type { OperatorStatsApiResponse } from "@/lib/types/operator"

const STATS_PATH = "/api/v1/operator/stats"

function fetchOperatorStats() {
  return apiRequest<OperatorStatsApiResponse>(STATS_PATH, {
    method: "GET",
  })
}

export { fetchOperatorStats }
