
import { createAuthClient } from "better-auth/react"
import { inferAdditionalFields } from "better-auth/client/plugins"

const authRoles = ["user", "operator", "admin"] as const

type AuthRole = (typeof authRoles)[number]

type AuthSessionUser = {
  id?: string
  name?: string | null
  email?: string | null
  image?: string | null
  role?: unknown
  phone?: string | null
  district?: string | null
  address?: string | null
  farmName?: string | null
  isVerified?: boolean | null
}

const authBaseURL =
  process.env.NEXT_PUBLIC_BETTER_AUTH_URL ??
  process.env.NEXT_PUBLIC_API_URL ??
  "http://localhost:5000"

const authClient = createAuthClient({
  baseURL: authBaseURL,
  plugins: [
    inferAdditionalFields({
      user: {
        role: {
          type: "string",
          required: false,
          defaultValue: "user",
        },
        phone: {
          type: "string",
          required: false,
        },
        district: {
          type: "string",
          required: false,
        },
        address: {
          type: "string",
          required: false,
        },
        farmName: {
          type: "string",
          required: false,
        },
        isVerified: {
          type: "boolean",
          required: false,
        },
      },
    }),
  ],
})

function normalizeRole(value: unknown): AuthRole {
  const values = Array.isArray(value) ? value : [value]
  const roles = new Set<AuthRole>()

  for (const item of values) {
    if (typeof item !== "string") {
      continue
    }

    const normalized = item.trim().toLowerCase()

    if (
      normalized === "user" ||
      normalized === "operator" ||
      normalized === "admin"
    ) {
      roles.add(normalized)
    }
  }

  if (roles.has("admin")) {
    return "admin"
  }

  if (roles.has("operator")) {
    return "operator"
  }

  return "user"
}

function getDashboardPath(role: AuthRole) {
  return `/dashboard/${role}`
}

export { authClient, authRoles, getDashboardPath, normalizeRole }
export type { AuthRole, AuthSessionUser }
