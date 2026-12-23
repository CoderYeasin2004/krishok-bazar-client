import { fetchOperatorStats } from "@/lib/api/operator-stats"
import type {
  OperatorOverviewData,
  OperatorOverviewStats,
  OperatorStatsApiDto,
} from "@/lib/types/operator"

function toFiniteNumberOrNull(value: unknown) {
  return typeof value === "number" && Number.isFinite(value) ? value : null
}

function mapOperatorOverviewStats(
  dto: OperatorStatsApiDto
): OperatorOverviewStats {
  return {
    totalBatches: toFiniteNumberOrNull(dto.totalBatches),
    openBatches: toFiniteNumberOrNull(dto.openBatches),
    totalKgSold: toFiniteNumberOrNull(dto.totalKgSold),
    totalRevenue: toFiniteNumberOrNull(dto.totalRevenue),
  }
}

function mapOperatorOverviewData(dto: OperatorStatsApiDto): OperatorOverviewData {
  return {
    stats: mapOperatorOverviewStats(dto),
    isVerified: typeof dto.isVerified === "boolean" ? dto.isVerified : null,
  }
}

async function getOperatorStats(): Promise<OperatorOverviewData> {
  const response = await fetchOperatorStats()

  if (!response?.success) {
    throw new Error(response?.message || "Failed to fetch operator stats.")
  }

  if (!response.data) {
    throw new Error("Failed to fetch operator stats.")
  }

  return mapOperatorOverviewData(response.data)
}

export { getOperatorStats, mapOperatorOverviewData }
