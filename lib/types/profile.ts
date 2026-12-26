import type { AuthRole } from "@/lib/auth-client"

/**
 * Shared types for the profile page used by User, Operator and Admin accounts.
 *
 * Additional session fields are optional because they may not be present in
 * every session payload. The UI never invents a fallback value.
 */

export type ProfileSessionUser = {
  id?: string | null
  name?: string | null
  email?: string | null
  image?: string | null
  role?: unknown
  phone?: string | null
  district?: string | null
  /** User address for the profile form. */
  address?: string | null
  /** Operator farm name from the current session, when available. */
  farmName?: string | null
  /** Legacy fallback for sessions that still expose `farmGroupName`. */
  farmGroupName?: string | null
}

export type ProfileFormValues = {
  name: string
  address: string
  phone: string
  district: string
  farmName: string
}

export type ProfileField = keyof ProfileFormValues

export type ProfileFormErrors = Partial<Record<ProfileField, string>>

export type ProfileFormProps = {
  user: ProfileSessionUser
  role: AuthRole
}

export type ProfileApiResponse = {
  success: boolean
  message?: string
  data?: {
    user?: ProfileSessionUser
  }
}
