const DEFAULT_AUTH_BASE_URL = "http://localhost:5000"
const TOKEN_REFRESH_SKEW_MS = 30_000

type CachedToken = {
  token: string
  expiresAt: number | null
}

let cachedToken: CachedToken | null = null
let pendingTokenRequest: Promise<string | null> | null = null
let tokenVersion = 0

function getAuthBaseURL() {
  const configured =
    process.env.NEXT_PUBLIC_BETTER_AUTH_URL ?? process.env.NEXT_PUBLIC_API_URL

  return (configured ?? DEFAULT_AUTH_BASE_URL).replace(/\/+$/, "")
}

function getTokenExpiry(token: string): number | null {
  try {
    const payload = token.split(".")[1]

    if (!payload || typeof atob !== "function") {
      return null
    }

    const normalized = payload.replace(/-/g, "+").replace(/_/g, "/")
    const padded = normalized.padEnd(Math.ceil(normalized.length / 4) * 4, "=")
    const decoded = JSON.parse(atob(padded)) as { exp?: unknown }

    return typeof decoded.exp === "number" ? decoded.exp * 1000 : null
  } catch {
    return null
  }
}

function hasUsableCachedToken(now = Date.now()) {
  if (!cachedToken) {
    return false
  }

  if (
    cachedToken.expiresAt !== null &&
    cachedToken.expiresAt - TOKEN_REFRESH_SKEW_MS <= now
  ) {
    return false
  }

  return true
}

async function requestAuthToken(): Promise<string | null> {
  if (typeof window === "undefined") {
    return null
  }

  const version = tokenVersion

  try {
    const response = await fetch(`${getAuthBaseURL()}/api/auth/token`, {
      method: "GET",
      credentials: "include",
      headers: {
        Accept: "application/json",
      },
      cache: "no-store",
    })

    if (!response.ok) {
      return null
    }

    const payload = (await response.json().catch(() => null)) as {
      token?: unknown
    } | null
    const token =
      typeof payload?.token === "string" ? payload.token.trim() : ""

    if (!token) {
      return null
    }

    if (version !== tokenVersion) {
      return null
    }

    cachedToken = {
      token,
      expiresAt: getTokenExpiry(token),
    }

    return token
  } catch {
    return null
  }
}

async function getAuthToken(
  options: { forceRefresh?: boolean } = {}
): Promise<string | null> {
  if (typeof window === "undefined") {
    return null
  }

  const { forceRefresh = false } = options

  if (!forceRefresh && hasUsableCachedToken()) {
    return cachedToken?.token ?? null
  }

  if (!forceRefresh && pendingTokenRequest) {
    return pendingTokenRequest
  }

  if (forceRefresh && pendingTokenRequest) {
    await pendingTokenRequest
  }

  const request = requestAuthToken()
  pendingTokenRequest = request

  try {
    return await request
  } finally {
    if (pendingTokenRequest === request) {
      pendingTokenRequest = null
    }
  }
}

function clearAuthToken() {
  tokenVersion += 1
  cachedToken = null
}

export { clearAuthToken, getAuthBaseURL, getAuthToken }
