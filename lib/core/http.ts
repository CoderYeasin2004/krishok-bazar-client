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
  const { query, json, headers, ...init } = options
  const requestHeaders = new Headers(headers)

  if (!requestHeaders.has("Accept")) {
    requestHeaders.set("Accept", "application/json")
  }

  if (json !== undefined && !requestHeaders.has("Content-Type")) {
    requestHeaders.set("Content-Type", "application/json")
  }

  let response: Response

  try {
    response = await fetch(buildUrl(path, query), {
      ...init,
      headers: requestHeaders,
      body: json !== undefined ? JSON.stringify(json) : undefined,
      credentials: init.credentials ?? "include",
      cache: init.cache ?? "no-store",
    })
  } catch {
    throw new ApiError(
      "Unable to reach the server. Please check your connection and try again.",
      0
    )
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
