"use client"

import * as React from "react"
import { AlertCircle, Leaf, Send, Sparkles, User } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import {
  MessageScroller as MessageScrollerRoot,
  MessageScrollerViewport,
  MessageScrollerContent,
} from "@/components/ui/message-scroller"
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageFooter,
} from "@/components/ui/message"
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
  const textareaRef = React.useRef<HTMLTextAreaElement>(null)
  const [messages, setMessages] = React.useState<ChatMessage[]>([])
  const [inputValue, setInputValue] = React.useState("")
  const [isSending, setIsSending] = React.useState(false)
  const [inlineError, setInlineError] = React.useState<string | null>(null)

  const trimmed = inputValue.trim()
  const canSend = Boolean(trimmed) && !isSending && trimmed.length <= MAX_MESSAGE_LENGTH
  const isNearLimit = inputValue.length >= MAX_MESSAGE_LENGTH - 50

  const suggestions = [
    t("aiAssistant.suggestionCrops"),
    t("aiAssistant.suggestionPreorder"),
    t("aiAssistant.suggestionDelivery"),
    t("aiAssistant.suggestionPayments"),
  ]

  function handleSuggestion(prompt: string) {
    if (isSending) {
      return
    }

    setInputValue(prompt)
    requestAnimationFrame(() => {
      const textarea = textareaRef.current
      if (!textarea) {
        return
      }

      textarea.focus()
      textarea.setSelectionRange(prompt.length, prompt.length)
    })
  }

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
    <div className="relative flex h-[calc(100dvh-5.5rem)] w-full flex-col overflow-hidden bg-background sm:h-[calc(100dvh-6.5rem)] sm:p-4 lg:p-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -top-28 -left-24 size-72 rounded-full bg-primary/10 blur-3xl dark:bg-primary/10" />
        <div className="absolute -right-24 bottom-0 size-80 rounded-full bg-chart-2/15 blur-3xl dark:bg-chart-2/10" />
      </div>

      <Card className="relative z-10 mx-auto flex min-h-0 w-full max-w-4xl flex-1 flex-col gap-0 overflow-hidden rounded-none bg-card py-0 text-card-foreground ring-0 sm:rounded-3xl sm:shadow-xl sm:shadow-primary/5 sm:ring-1 sm:ring-border/70 dark:sm:ring-input/30">
        <header className="relative shrink-0 overflow-hidden border-b border-border/70 bg-linear-to-r from-accent via-card to-card px-4 py-3.5 sm:px-6 sm:py-5 dark:from-accent/70 dark:via-card dark:to-card">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-16 right-6 size-40 rounded-full bg-primary/10 blur-2xl dark:bg-primary/15"
          />
          <div className="relative flex items-center gap-3 sm:gap-4">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-md shadow-primary/20 ring-1 ring-primary/20 sm:size-12 sm:rounded-[1.1rem]">
              <Leaf className="size-5 sm:size-6" aria-hidden="true" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <h2 className="text-base font-semibold tracking-tight text-foreground sm:text-lg">
                  {t("aiAssistant.title")}
                </h2>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-2 py-0.5 text-[0.65rem] font-semibold tracking-wide text-primary uppercase ring-1 ring-primary/20 dark:bg-primary/15">
                  <span
                    aria-hidden="true"
                    className="relative flex size-1.5"
                  >
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary/60 motion-reduce:animate-none" />
                    <span className="relative inline-flex size-1.5 rounded-full bg-primary" />
                  </span>
                  {t("aiAssistant.online")}
                </span>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                {t("aiAssistant.subtitle")}
              </p>
            </div>
          </div>
        </header>

        <div className="relative flex min-h-0 flex-1 flex-col bg-muted/20 dark:bg-background/25">
          <MessageScrollerRoot>
            <MessageScrollerViewport className="p-4 sm:p-6">
              <MessageScrollerContent className="gap-4 sm:gap-5">
                {messages.length === 0 ? (
                  <div className="my-auto flex w-full max-w-xl flex-col items-center gap-5 px-1 py-2 text-center sm:gap-6 sm:px-4">
                    <div className="relative" aria-hidden="true">
                      <div className="absolute -inset-5 rounded-full bg-primary/10 blur-2xl dark:bg-primary/15" />
                      <div className="relative flex size-20 items-center justify-center rounded-[1.75rem] bg-linear-to-br from-accent via-card to-secondary shadow-lg shadow-primary/10 ring-1 ring-primary/15 sm:size-24 sm:rounded-[2rem] dark:from-accent dark:via-card dark:to-background">
                        <Leaf className="size-9 text-primary sm:size-10" />
                        <span className="absolute -top-1.5 -right-1.5 flex size-7 items-center justify-center rounded-full bg-card text-primary shadow-sm ring-1 ring-primary/15">
                          <Sparkles className="size-3.5" />
                        </span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-lg font-semibold tracking-tight text-foreground sm:text-xl">
                        {t("aiAssistant.welcomeTitle")}
                      </h3>
                      <p className="mx-auto max-w-md text-sm leading-relaxed text-muted-foreground">
                        {t("aiAssistant.welcome")}
                      </p>
                    </div>

                    <div className="w-full max-w-xl space-y-3">
                      <p className="text-xs font-medium tracking-[0.14em] text-muted-foreground uppercase">
                        {t("aiAssistant.suggestionsTitle")}
                      </p>
                      <div className="flex flex-wrap justify-center gap-2">
                        {suggestions.map((prompt) => (
                          <Button
                            key={prompt}
                            type="button"
                            variant="outline"
                            disabled={isSending}
                            onClick={() => handleSuggestion(prompt)}
                            className="h-auto max-w-full rounded-full border-border/80 bg-card/80 px-3.5 py-2 text-left text-xs leading-snug font-medium whitespace-normal text-foreground shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary/30 hover:bg-accent hover:text-accent-foreground motion-reduce:transform-none motion-reduce:transition-none sm:px-4 sm:text-sm dark:border-input/40 dark:bg-card/60"
                          >
                            {prompt}
                          </Button>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : null}

                {messages.map((message) => {
                  const isUser = message.role === "user"

                  return (
                    <Message
                      key={message.id}
                      align={isUser ? "end" : "start"}
                    >
                      <MessageAvatar className="rounded-xl bg-transparent">
                        <div
                          className={`flex size-8 shrink-0 items-center justify-center rounded-xl ring-1 ${
                            isUser
                              ? "bg-secondary text-secondary-foreground ring-border/70"
                              : "bg-accent text-primary ring-primary/15 dark:bg-primary/15 dark:text-primary"
                          }`}
                        >
                          {isUser ? (
                            <User className="size-4" aria-hidden="true" />
                          ) : (
                            <Leaf className="size-4" aria-hidden="true" />
                          )}
                        </div>
                      </MessageAvatar>
                      <MessageContent className="gap-1.5">
                        <Bubble
                          variant={isUser ? "default" : "outline"}
                          align={isUser ? "end" : "start"}
                          className={
                            isUser
                              ? "max-w-[85%] sm:max-w-[72%]"
                              : "max-w-[90%] sm:max-w-[78%]"
                          }
                        >
                          <BubbleContent
                            className={`rounded-2xl px-4 py-2.5 text-sm leading-relaxed whitespace-pre-wrap shadow-sm ${
                              isUser
                                ? "rounded-tr-md"
                                : "rounded-tl-md border-border/80 bg-card text-card-foreground shadow-primary/5 dark:border-border dark:bg-card"
                            }`}
                          >
                            {message.text}
                          </BubbleContent>
                        </Bubble>
                        <MessageFooter className="px-1 text-[0.7rem] font-normal text-muted-foreground">
                          {formatTime(message.createdAt)}
                        </MessageFooter>
                      </MessageContent>
                    </Message>
                  )
                })}

                {isSending ? (
                  <Message align="start">
                    <MessageAvatar className="rounded-xl bg-transparent">
                      <div className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-accent text-primary ring-1 ring-primary/15 dark:bg-primary/15 dark:text-primary">
                        <Leaf className="size-4 animate-pulse motion-reduce:animate-none" aria-hidden="true" />
                      </div>
                    </MessageAvatar>
                    <MessageContent>
                      <Bubble
                        variant="outline"
                        align="start"
                        className="max-w-[90%] sm:max-w-[78%]"
                      >
                        <BubbleContent className="rounded-2xl rounded-tl-md border-border/80 bg-card px-4 py-3 shadow-sm shadow-primary/5 dark:border-border dark:bg-card">
                          <div
                            aria-hidden="true"
                            className="flex items-center gap-1.5"
                          >
                            <span className="size-1.5 animate-bounce rounded-full bg-muted-foreground/70 [animation-delay:0ms] motion-reduce:animate-none" />
                            <span className="size-1.5 animate-bounce rounded-full bg-muted-foreground/70 [animation-delay:150ms] motion-reduce:animate-none" />
                            <span className="size-1.5 animate-bounce rounded-full bg-muted-foreground/70 [animation-delay:300ms] motion-reduce:animate-none" />
                          </div>
                          <span className="sr-only">{t("aiAssistant.sending")}</span>
                        </BubbleContent>
                      </Bubble>
                    </MessageContent>
                  </Message>
                ) : null}

                {inlineError ? (
                  <div
                    role="alert"
                    className="flex items-start gap-2 rounded-xl border border-destructive/25 bg-destructive/5 px-3.5 py-2.5 text-sm text-destructive"
                  >
                    <AlertCircle
                      className="mt-0.5 size-4 shrink-0"
                      aria-hidden="true"
                    />
                    <span className="leading-relaxed">{inlineError}</span>
                  </div>
                ) : null}
              </MessageScrollerContent>
            </MessageScrollerViewport>
          </MessageScrollerRoot>
        </div>

        <form
          onSubmit={handleSubmit}
          className="shrink-0 border-t border-border/70 bg-card/95 px-3 py-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] sm:px-6 sm:py-5 sm:pb-5"
        >
          <div className="mx-auto w-full max-w-3xl">
            <div className="flex items-end gap-2 rounded-[1.5rem] border border-border bg-background p-2 shadow-sm transition-shadow focus-within:border-primary/50 focus-within:ring-3 focus-within:ring-primary/15 sm:rounded-[1.75rem] dark:bg-muted/30">
              <Textarea
                ref={textareaRef}
                value={inputValue}
                onChange={(event) => setInputValue(event.target.value)}
                placeholder={t("aiAssistant.placeholder")}
                aria-label={t("aiAssistant.inputLabel")}
                disabled={isSending}
                className="min-h-[48px] max-h-40 flex-1 resize-none border-0 bg-transparent px-3 py-2.5 text-base shadow-none focus-visible:border-0 focus-visible:ring-0 disabled:bg-transparent disabled:opacity-60 md:text-sm dark:bg-transparent dark:disabled:bg-transparent"
                maxLength={MAX_MESSAGE_LENGTH}
              />
              <Button
                type="submit"
                disabled={!canSend}
                className="mb-0.5 size-11 shrink-0 rounded-2xl shadow-sm shadow-primary/20 transition-all hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-md motion-reduce:transform-none motion-reduce:transition-none disabled:translate-y-0 disabled:shadow-none sm:size-12"
              >
                {isSending ? (
                  <>
                    <Spinner className="size-4" aria-hidden="true" />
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
            <div className="mt-2 flex items-center justify-between gap-3 px-1.5 text-[0.7rem] text-muted-foreground">
              <span className="hidden sm:inline">
                {t("aiAssistant.composerHint")}
              </span>
              <span
                className={`ml-auto tabular-nums ${
                  isNearLimit ? "font-medium text-destructive" : ""
                }`}
              >
                {inputValue.length}/{MAX_MESSAGE_LENGTH}
              </span>
            </div>
          </div>
        </form>
      </Card>
    </div>
  )
}

export { HarvestChat }
