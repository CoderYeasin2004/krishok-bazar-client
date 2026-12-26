import { apiRequest } from "@/lib/core/http"
import type {
  AiChatApiResponse,
  AiChatRequest,
} from "@/lib/types/ai"

const CHAT_PATH = "/api/v1/ai/chat"

async function sendAiMessage(message: string) {
  return apiRequest<AiChatApiResponse>(CHAT_PATH, {
    method: "POST",
    json: { message },
  })
}

export type { AiChatRequest }
export { sendAiMessage }
