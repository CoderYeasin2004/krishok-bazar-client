/**
 * Shared types for the admin dashboard.
 *
 * The UI never invents values: every field is `number | null` so an
 * unavailable metric can be rendered as an empty state rather than a
 * fabricated number.
 */

export type AdminOverviewStats = {
  totalUsers: number | null
  totalOperators: number | null
  pendingOperators: number | null
  totalBatches: number | null
  totalRevenue: number | null
}

export type RevenueDataPoint = {
  /** Short label for the period, e.g. "Jan" or "2026-01". */
  period: string
  /** Total revenue for the period, in BDT. */
  revenue: number
}

export type AdminOverviewData = {
  stats: AdminOverviewStats
  revenue: RevenueDataPoint[]
}

export type AdminOverviewProps = {
  /** Aggregated overview data. `null` renders clean empty states. */
  data?: AdminOverviewData | null
  /** Renders skeletons while the first payload is loading. */
  isLoading?: boolean
  /** Human-readable message rendered when loading the overview fails. */
  error?: string | null
}
