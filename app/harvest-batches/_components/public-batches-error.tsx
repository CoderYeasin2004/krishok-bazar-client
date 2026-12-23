"use client"

import * as React from "react"
import { RotateCcw, TriangleAlert } from "lucide-react"

import { useTranslation } from "@/components/language-provider"
import { Button } from "@/components/ui/button"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"

import { retryPublicBatches } from "../actions"

function PublicBatchesError({ message }: { message?: string | null }) {
  const { t } = useTranslation()
  const [isPending, startTransition] = React.useTransition()

  const handleRetry = React.useCallback(() => {
    startTransition(async () => {
      await retryPublicBatches()
    })
  }, [])

  const description =
    message && message.trim()
      ? message
      : t("states.error.description")

  return (
    <div role="alert" className="mx-auto mt-10 max-w-xl sm:mt-12">
      <Empty className="border border-dashed border-destructive/30 bg-destructive/5 px-6 py-12">
        <EmptyHeader>
          <EmptyMedia
            variant="icon"
            className="size-12 rounded-2xl bg-destructive/10 text-destructive ring-1 ring-destructive/10 [&_svg:not([class*='size-'])]:size-5"
          >
            <TriangleAlert aria-hidden="true" />
          </EmptyMedia>
          <EmptyTitle className="text-base font-semibold">
            {t("states.error.title")}
          </EmptyTitle>
          <EmptyDescription>{description}</EmptyDescription>
        </EmptyHeader>

        <EmptyContent>
          <Button
            type="button"
            variant="outline"
            onClick={handleRetry}
            disabled={isPending}
            className="h-10 rounded-full px-5"
          >
            <RotateCcw
              className={
                isPending
                  ? "size-4 animate-spin motion-reduce:animate-none"
                  : "size-4"
              }
              aria-hidden="true"
            />
            {t("common.actions.retry")}
          </Button>
        </EmptyContent>
      </Empty>
    </div>
  )
}

export { PublicBatchesError }
