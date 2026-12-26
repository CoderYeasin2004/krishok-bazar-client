import { apiRequest } from "@/lib/core/http"
import type { ProfileApiResponse } from "@/lib/types/profile"

const PROFILE_PATH = "/api/v1/users/me"

export function updateProfile(formData: FormData) {
  return apiRequest<ProfileApiResponse>(PROFILE_PATH, {
    method: "PATCH",
    formData,
  })
}
