import { clearAuthToken, getAuthToken } from "@/lib/auth-token"
import type {
  ApiErrorBody,
  ApiRequestOptions,
} from "@/lib/types/api"

const DEFAULT_API_BASE_URL = "http://localhost:5000"

function getApiBaseUrl() {
  const configured =
    process.env.NEXT_PUBLIC_API_URL ?? process.env.NEXT_PUBLIC_BETTER_AUTH_URL

  return (configured ?? DEFAULT_API_BASE_URL).replace(/\/+$/, "")
}

class ApiError extends Error {
  status: number

  constructor(message: string, status: number) {
    super(message)
    this.name = "ApiError"
    this.status = status
  }
}

function buildUrl(path: string, query?: ApiRequestOptions["query"]) {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`
  const url = new URL(`${getApiBaseUrl()}${normalizedPath}`)

  if (query) {
    for (const [key, value] of Object.entries(query)) {
      if (value === undefined || value === null || value === "") {
        continue
      }

      url.searchParams.set(key, String(value))
    }
  }

  return url.toString()
}

function getErrorMessage(payload: unknown, status: number) {
  if (payload && typeof payload === "object") {
    const body = payload as ApiErrorBody

    if (typeof body.message === "string" && body.message.trim()) {
      return body.message.trim()
    }

    if (typeof body.error === "string" && body.error.trim()) {
      return body.error.trim()
    }
  }

  return `Request failed with status ${status}.`
}

async function apiRequest<T>(
  path: string,
  options: ApiRequestOptions = {}
): Promise<T> {
  const { query, json, formData, headers, auth = true, ...init } = options
  const url = buildUrl(path, query)
  const requestHeaders = new Headers(headers)

  if (!requestHeaders.has("Accept")) {
    requestHeaders.set("Accept", "application/json")
  }

  if (json !== undefined && !requestHeaders.has("Content-Type")) {
    requestHeaders.set("Content-Type", "application/json")
  }

  const hasExplicitAuth = requestHeaders.has("Authorization")
  let attachedToken: string | null = null

  if (auth && !hasExplicitAuth) {
    const token = await getAuthToken()

    if (token) {
      requestHeaders.set("Authorization", `Bearer ${token}`)
      attachedToken = token
    }
  }

  const send = async () => {
    try {
      return await fetch(url, {
        ...init,
        headers: new Headers(requestHeaders),
        body: formData ?? (json !== undefined ? JSON.stringify(json) : undefined),
        credentials: init.credentials ?? "include",
        cache: init.cache ?? "no-store",
      })
    } catch {
      throw new ApiError(
        "Unable to reach the server. Please check your connection and try again.",
        0
      )
    }
  }

  let response = await send()

  if (response.status === 401 && auth && !hasExplicitAuth) {
    clearAuthToken()
    const refreshedToken = await getAuthToken({ forceRefresh: true })

    if (refreshedToken && refreshedToken !== attachedToken) {
      requestHeaders.set("Authorization", `Bearer ${refreshedToken}`)
      response = await send()
    }
  }

  let payload: unknown = null
  const contentType = response.headers.get("content-type") ?? ""

  try {
    if (contentType.includes("application/json")) {
      payload = await response.json()
    } else {
      const text = await response.text()
      payload = text ? { message: text } : null
    }
  } catch {
    payload = null
  }

  if (!response.ok) {
    throw new ApiError(getErrorMessage(payload, response.status), response.status)
  }

  if (payload === null) {
    throw new ApiError(
      "Received an invalid response from the server.",
      response.status
    )
  }

  return payload as T
}

export { ApiError, apiRequest, getApiBaseUrl }
