"use client"

import * as React from "react"
import { AlertCircle, Leaf, Send, User } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import {
  MessageScroller as MessageScrollerRoot,
  MessageScrollerViewport,
  MessageScrollerContent,
} from "@/components/ui/message-scroller"
import { Message, MessageAvatar, MessageContent } from "@/components/ui/message"
import { Bubble, BubbleContent } from "@/components/ui/bubble"
import { Spinner } from "@/components/ui/spinner"
import { Textarea } from "@/components/ui/textarea"
import { toast } from "@/components/ui/toast"
import { useTranslation } from "@/components/language-provider"
import { sendAiMessage } from "@/lib/api/ai"
import type { ChatMessage } from "@/lib/types/ai"

const MAX_MESSAGE_LENGTH = 500

function formatTime(timestamp: number) {
  return new Date(timestamp).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  })
}

function HarvestChat() {
  const { t } = useTranslation()
  const idRef = React.useRef(0)
  const [messages, setMessages] = React.useState<ChatMessage[]>([])
  const [inputValue, setInputValue] = React.useState("")
  const [isSending, setIsSending] = React.useState(false)
  const [inlineError, setInlineError] = React.useState<string | null>(null)

  const trimmed = inputValue.trim()
  const canSend = Boolean(trimmed) && !isSending && trimmed.length <= MAX_MESSAGE_LENGTH

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!canSend) {
      return
    }

    const text = trimmed

    if (text.length > MAX_MESSAGE_LENGTH) {
      toast.add({
        type: "error",
        title: t("aiAssistant.error"),
      })
      return
    }

    setInlineError(null)

    const userMessage: ChatMessage = {
      id: `msg-${Date.now()}-${idRef.current++}`,
      text,
      role: "user",
      createdAt: Date.now(),
    }

    setMessages((current) => [...current, userMessage])
    setInputValue("")
    setIsSending(true)

    try {
      const response = await sendAiMessage(text)

      if (!response.success || !response.data?.answer) {
        throw new Error(response.message ?? t("aiAssistant.error"))
      }

      const assistantMessage: ChatMessage = {
        id: `msg-${Date.now()}-${idRef.current++}`,
        text: response.data.answer,
        role: "assistant",
        createdAt: Date.now(),
      }

      setMessages((current) => [...current, assistantMessage])
    } catch (caughtError) {
      const message =
        caughtError instanceof Error ? caughtError.message : t("aiAssistant.error")

      toast.add({
        type: "error",
        title: t("aiAssistant.error"),
        description: message,
      })
      setInlineError(message)
    } finally {
      setIsSending(false)
    }
  }

  return (
    <Card className="max-w-2xl mx-auto rounded-2xl border border-border/70 shadow-sm ring-1 ring-border/70 dark:border-input/30">
      <div className="border-b border-border/70 bg-muted/30 px-4 py-3 sm:px-6 sm:py-3.5 dark:bg-muted/40">
        <div className="flex items-center gap-2.5">
          <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Leaf className="size-5" aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-foreground">
              {t("aiAssistant.title")}
            </h2>
            <p className="mt-0.5 text-xs text-muted-foreground">
              {t("aiAssistant.subtitle")}
            </p>
          </div>
        </div>
      </div>

      <div className="flex-1 min-h-0 relative">
        <MessageScrollerRoot>
          <MessageScrollerViewport className="p-4 sm:p-6">
            <MessageScrollerContent>
              {messages.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
                  <Empty className="max-w-sm">
                    <EmptyHeader>
                      <EmptyMedia variant="icon">
                        <Leaf className="size-6 text-primary" aria-hidden="true" />
                      </EmptyMedia>
                      <EmptyTitle>{t("aiAssistant.emptyTitle")}</EmptyTitle>
                    </EmptyHeader>
                    <EmptyContent>
                      <EmptyDescription>
                        {t("aiAssistant.emptyDescription")}
                      </EmptyDescription>
                    </EmptyContent>
                  </Empty>
                  <p className="text-xs text-muted-foreground">
                    {t("aiAssistant.placeholder")}
                  </p>
                </div>
              ) : null}

              {messages.map((message) => (
                <Message
                  key={message.id}
                  align={message.role === "user" ? "end" : "start"}
                >
                  <MessageAvatar>
                    <div
                      className={`size-6 shrink-0 rounded-lg flex items-center justify-center ${
                        message.role === "user"
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted text-muted-foreground dark:bg-input/30 dark:text-foreground"
                      }`}
                    >
                      {message.role === "user" ? (
                        <User className="size-3.5" aria-hidden="true" />
                      ) : (
                        <Leaf className="size-3.5" aria-hidden="true" />
                      )}
                    </div>
                  </MessageAvatar>
                  <MessageContent>
                    <Bubble
                      variant={message.role === "user" ? "default" : "outline"}
                      align={message.role === "user" ? "end" : "start"}
                      className={message.role === "user" ? "rounded-tl-none" : "rounded-tr-none"}
                    >
                      <BubbleContent>
                        {message.text}
                        <span className="mt-1 block text-[0.65rem] text-muted-foreground">
                          {formatTime(message.createdAt)}
                        </span>
                      </BubbleContent>
                    </Bubble>
                  </MessageContent>
                </Message>
              ))}

              {isSending ? (
                <Message align="start">
                  <MessageAvatar>
                    <div className="size-6 shrink-0 rounded-lg bg-muted text-muted-foreground dark:bg-input/30 dark:text-foreground flex items-center justify-center">
                      <Leaf className="size-3.5 animate-pulse" aria-hidden="true" />
                    </div>
                  </MessageAvatar>
                  <MessageContent>
                    <Bubble variant="outline" align="start" className="rounded-tr-none">
                      <BubbleContent>
                        <div className="flex items-center gap-2">
                          <Spinner className="size-3.5" />
                          <span>{t("aiAssistant.sending")}</span>
                        </div>
                      </BubbleContent>
                    </Bubble>
                  </MessageContent>
                </Message>
              ) : null}

              {inlineError ? (
                <div className="mx-4 mb-2 rounded-lg border border-destructive/20 bg-destructive/5 px-3 py-2 text-sm text-destructive">
                  {inlineError}
                </div>
              ) : null}
            </MessageScrollerContent>
          </MessageScrollerViewport>
        </MessageScrollerRoot>
      </div>

      <form onSubmit={handleSubmit} className="border-t border-border/70 bg-muted/50 p-4 sm:p-6 dark:bg-muted/40">
        <div className="flex gap-2">
          <Textarea
            value={inputValue}
            onChange={(event) => setInputValue(event.target.value)}
            placeholder={t("aiAssistant.placeholder")}
            disabled={isSending}
            className="flex-1 min-h-[48px] md:min-h-[52px]"
            maxLength={MAX_MESSAGE_LENGTH}
          />
          <Button
            type="submit"
            disabled={!canSend}
            className="h-full shrink-0 rounded-lg px-4"
          >
            {isSending ? (
              <>
                <Spinner className="size-3.5" aria-hidden="true" />
                <span className="sr-only">{t("aiAssistant.sending")}</span>
              </>
            ) : (
              <>
                <Send className="size-4" aria-hidden="true" />
                <span className="sr-only">{t("aiAssistant.send")}</span>
              </>
            )}
          </Button>
        </div>
      </form>
    </Card>
  )
}

export { HarvestChat }
