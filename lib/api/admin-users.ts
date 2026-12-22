import { apiRequest } from "@/lib/core/http"
import type {
  AdminUserApiResponse,
  AdminUsersApiResponse,
  AdminUsersQuery,
} from "@/lib/types/admin-users"

const USERS_PATH = "/api/v1/users"

function fetchAdminUsers({
  page = 1,
  limit = 10,
  role,
}: AdminUsersQuery = {}) {
  return apiRequest<AdminUsersApiResponse>(USERS_PATH, {
    method: "GET",
    query: {
      page,
      limit,
      role,
    },
  })
}

function requestOperatorVerification(id: string, isVerified: boolean) {
  return apiRequest<AdminUserApiResponse>(
    `${USERS_PATH}/${encodeURIComponent(id)}/verify`,
    {
      method: "PATCH",
      json: { isVerified },
    }
  )
}

export { fetchAdminUsers, requestOperatorVerification }
