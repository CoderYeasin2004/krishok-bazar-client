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
  /**
   * Called after the admin confirms a Verify or Unverify action.
   * The UI is intentionally not wired to an API yet.
   */
  onVerifyChange?: (
    user: AdminUser,
    nextVerified: boolean
  ) => void | Promise<void>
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
