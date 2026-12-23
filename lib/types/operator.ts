/**
 * Shared types for the operator dashboard.
 *
 * The UI never invents values: every metric is `number | null` so an
 * unavailable value renders as an empty state instead of a fabricated number.
 */

export type OperatorOverviewStats = {
  totalBatches: number | null
  openBatches: number | null
  totalKgSold: number | null
  totalRevenue: number | null
}

export type OperatorOverviewData = {
  stats: OperatorOverviewStats
  /** `false` shows the verification warning; `null` means status is unknown. */
  isVerified: boolean | null
}

export type OperatorOverviewProps = {
  /** Operator overview data. `null` renders clean empty states. */
  data?: OperatorOverviewData | null
  /** Renders skeletons while the first payload is loading. */
  isLoading?: boolean
  /** Human-readable message rendered when loading the overview fails. */
  error?: string | null
  /** Retries loading the overview after an error. */
  onRetry?: () => void
}

/** Raw operator stats shape returned by the backend stats API. */
export type OperatorStatsApiDto = {
  totalBatches?: number | null
  openBatches?: number | null
  totalKgSold?: number | null
  totalRevenue?: number | null
  isVerified?: boolean | null
}

export type OperatorStatsApiResponse = {
  success: boolean
  message?: string
  data: OperatorStatsApiDto
}
