/**
 * Shared types for the frontend API client layer.
 */

export type ApiQueryValue = string | number | boolean | null | undefined

export type ApiQueryParams = Record<string, ApiQueryValue>

export type ApiRequestOptions = Omit<RequestInit, "body" | "headers"> & {
  query?: ApiQueryParams
  json?: unknown
  headers?: HeadersInit
}

export type ApiErrorBody = {
  success?: boolean
  message?: string
  error?: string
}
