import { apiRequest } from "@/lib/core/http"
import type { AdminOverviewData } from "@/lib/types/admin"

const STATS_PATH = "/api/v1/admin/stats"

/** Raw admin stats shape returned by the backend stats API. */
export type AdminStatsApiDto = {
  totalUsers?: number | null
  totalOperators?: number | null
  pendingOperators?: number | null
  totalBatches?: number | null
  totalRevenue?: number | null
  revenueByCategory?: { category: string; revenue: number }[] | null
}

export type AdminStatsApiResponse = {
  success: boolean
  message?: string
  data: AdminStatsApiDto
}

async function fetchAdminStats(): Promise<AdminOverviewData> {
  const response = await apiRequest<AdminStatsApiResponse>(STATS_PATH, {
    method: "GET",
  })

  if (!response.success) {
    throw new Error(response.message || "Failed to fetch admin stats.")
  }

  const { data } = response

  return {
    stats: {
      totalUsers: data.totalUsers ?? null,
      totalOperators: data.totalOperators ?? null,
      pendingOperators: data.pendingOperators ?? null,
      totalBatches: data.totalBatches ?? null,
      totalRevenue: data.totalRevenue ?? null,
    },
    revenue: data.revenueByCategory ?? [],
  }
}

export { fetchAdminStats }
