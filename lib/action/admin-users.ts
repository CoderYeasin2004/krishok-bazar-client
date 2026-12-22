import {
  fetchAdminUsers,
  requestOperatorVerification,
} from "@/lib/api/admin-users"
import type {
  AdminUser,
  AdminUserApiDto,
  AdminUsersQuery,
  AdminUsersResult,
  UserRole,
} from "@/lib/types/admin-users"

const ALLOWED_ROLES: readonly UserRole[] = ["user", "operator", "admin"]

function normalizeRole(role: unknown): UserRole {
  if (typeof role !== "string") {
    return "user"
  }

  const normalized = role.trim().toLowerCase()

  return ALLOWED_ROLES.includes(normalized as UserRole)
    ? (normalized as UserRole)
    : "user"
}

function mapAdminUser(dto: AdminUserApiDto): AdminUser {
  return {
    id: String(dto.id ?? ""),
    name: dto.name?.trim() ?? "",
    email: dto.email?.trim() ?? "",
    photoUrl: dto.image ?? null,
    role: normalizeRole(dto.role),
    district: dto.district ?? null,
    joinedAt: dto.createdAt ?? null,
    verificationStatus: dto.isVerified ? "verified" : "unverified",
  }
}

async function getAdminUsers(
  query: AdminUsersQuery = {}
): Promise<AdminUsersResult> {
  const response = await fetchAdminUsers(query)

  if (!response?.success || !Array.isArray(response.data)) {
    throw new Error(response?.message || "Failed to fetch users.")
  }

  const meta = response.meta ?? {
    page: query.page ?? 1,
    limit: query.limit ?? 10,
    total: response.data.length,
    totalPages: response.data.length > 0 ? 1 : 0,
  }

  return {
    users: response.data.map(mapAdminUser),
    meta,
  }
}

async function setOperatorVerification(
  user: AdminUser,
  isVerified: boolean
): Promise<AdminUser> {
  if (user.role !== "operator") {
    throw new Error("Only operators can be verified or unverified.")
  }

  const response = await requestOperatorVerification(user.id, isVerified)

  if (!response?.success || !response.data) {
    throw new Error(
      response?.message || "Unable to update verification status."
    )
  }

  return mapAdminUser(response.data)
}

export { getAdminUsers, mapAdminUser, setOperatorVerification }
