/**
 * Shared types for the frontend API client layer.
 */

export type ApiQueryValue = string | number | boolean | null | undefined

export type ApiQueryParams = Record<string, ApiQueryValue>

export type ApiRequestOptions = Omit<RequestInit, "body" | "headers"> & {
  query?: ApiQueryParams
  json?: unknown
  /** Raw multipart form data body. When set, `json` is ignored and the
   * browser generates the multipart boundary automatically. */
  formData?: FormData
  headers?: HeadersInit
  /**
   * Attach the Better Auth JWT as a Bearer token on browser requests.
   * Defaults to true; set to false for public endpoints.
   */
  auth?: boolean
}

export type ApiErrorBody = {
  success?: boolean
  message?: string
  error?: string
}
