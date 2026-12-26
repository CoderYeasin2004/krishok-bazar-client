/**
 * Shared types for the Harvest Assistant chat.
 *
 * Contract confirmed against the backend controller at
 * `krishok-bazar-server/src/modules/ai/ai.controller.ts`:
 *   POST /api/v1/ai/chat  body { message }  ->  { success, data: { answer } }
 * Errors return { success: false, message } with a 4xx/5xx status.
 */

export type AiChatRequest = {
  message: string
}

export type AiChatResponse = {
  answer: string
}

export type AiChatApiResponse = {
  success: boolean
  message?: string
  data?: AiChatResponse
}

export type ChatMessage = {
  id: string
  text: string
  role: "user" | "assistant"
  createdAt: number
}
