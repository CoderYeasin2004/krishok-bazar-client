/**
 * Shared types for the admin Users Management page.
 */

export type UserRole = "user" | "operator" | "admin"

export type UserRoleFilter = "all" | UserRole

export type UserVerificationStatus = "verified" | "pending" | "unverified"

export type AdminUser = {
  id: string
  name: string
  email: string
  photoUrl?: string | null
  role: UserRole
  district?: string | null
  /** ISO timestamp or date string for when the account was created. */
  joinedAt?: string | null
  verificationStatus: UserVerificationStatus
}

export type AdminUsersManagementProps = {
  /** Registered users. `null` or omitted renders a clean empty state. */
  users?: AdminUser[] | null
  /** Renders skeleton rows while the first payload is loading. */
  isLoading?: boolean
  /** Human-readable message rendered when loading users fails. */
  error?: string | null
  /** Called after the admin confirms a Verify or Unverify action. */
  onVerifyChange?: (
    user: AdminUser,
    nextVerified: boolean
  ) => void | Promise<void>
}

/** Raw user shape returned by the backend users API. */
export type AdminUserApiDto = {
  id: string
  name?: string | null
  email?: string | null
  image?: string | null
  role?: string | null
  district?: string | null
  createdAt?: string | null
  isVerified?: boolean | null
}

export type AdminUsersQuery = {
  page?: number
  limit?: number
  role?: UserRole
}

export type AdminUsersMeta = {
  page: number
  limit: number
  total: number
  totalPages: number
}

export type AdminUsersApiResponse = {
  success: boolean
  message?: string
  data: AdminUserApiDto[]
  meta?: AdminUsersMeta
}

export type AdminUserApiResponse = {
  success: boolean
  message?: string
  data: AdminUserApiDto
}

export type AdminUsersResult = {
  users: AdminUser[]
  meta: AdminUsersMeta
}

export type UsersToolbarProps = {
  searchQuery: string
  onSearchChange: (value: string) => void
  roleFilter: UserRoleFilter
  onRoleFilterChange: (value: UserRoleFilter) => void
}

export type UsersTableProps = {
  users: AdminUser[]
  isLoading?: boolean
  onRequestVerifyToggle: (user: AdminUser) => void
}

export type UserVerifyDialogProps = {
  user: AdminUser | null
  open: boolean
  onOpenChange: (open: boolean) => void
  isSubmitting?: boolean
  error?: string | null
  onConfirm: () => void
}
