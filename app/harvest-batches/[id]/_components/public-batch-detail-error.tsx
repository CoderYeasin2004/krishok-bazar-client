"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowLeft, RotateCcw, TriangleAlert } from "lucide-react"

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

import { PublicBatchesBackdrop } from "../../_components/public-batches-backdrop"

function PublicBatchDetailError({ message }: { message?: string | null }) {
  const router = useRouter()
  const { t } = useTranslation()
  const [isPending, startTransition] = React.useTransition()

  const handleRetry = React.useCallback(() => {
    startTransition(() => {
      router.refresh()
    })
  }, [router, startTransition])

  const description =
    message && message.trim() ? message : t("states.error.description")

  return (
    <div className="relative isolate min-h-[calc(100svh-6.5rem)] overflow-x-clip bg-background">
      <PublicBatchesBackdrop />

      <section className="mx-auto flex max-w-3xl flex-col items-center px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <Link
          href="/harvest-batches"
          className="inline-flex items-center gap-2 self-start text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          {t("batch.backToList")}
        </Link>

        <div role="alert" className="mt-8 w-full sm:mt-10">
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
              <div className="flex flex-wrap items-center justify-center gap-2">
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

                <Button
                  nativeButton={false}
                  variant="ghost"
                  render={<Link href="/harvest-batches" />}
                  className="h-10 rounded-full px-5"
                >
                  <ArrowLeft aria-hidden="true" />
                  {t("batch.backToList")}
                </Button>
              </div>
            </EmptyContent>
          </Empty>
        </div>
      </section>
    </div>
  )
}

export { PublicBatchDetailError }
