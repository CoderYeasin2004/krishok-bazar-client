/**
 * Shared types for the user dashboard.
 *
 * The UI never invents values: every metric is `number | null` so an
 * unavailable value renders as an empty state instead of a fabricated number.
 */

export type UserOverviewStats = {
  totalOrders: number | null
  activeOrders: number | null
  totalKgPurchased: number | null
  totalSpent: number | null
}

export type UserOverviewData = {
  stats: UserOverviewStats
}

export type UserOverviewProps = {
  /** User overview data. `null` renders clean empty states. */
  data?: UserOverviewData | null
  /** Renders skeletons while the first payload is loading. */
  isLoading?: boolean
  /** Human-readable message rendered when loading the overview fails. */
  error?: string | null
}
