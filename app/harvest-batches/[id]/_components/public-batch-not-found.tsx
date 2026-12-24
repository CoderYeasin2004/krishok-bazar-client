"use client"

import Link from "next/link"
import { ArrowLeft, Package } from "lucide-react"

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

function PublicBatchNotFound() {
  const { t } = useTranslation()

  return (
    <div className="relative isolate min-h-[calc(100svh-6.5rem)] overflow-x-clip bg-background">
      <PublicBatchesBackdrop />

      <section
        aria-labelledby="batch-not-found-heading"
        className="mx-auto flex max-w-3xl flex-col items-center px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
      >
        <Link
          href="/harvest-batches"
          className="inline-flex items-center gap-2 self-start text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          {t("batch.backToList")}
        </Link>

        <div className="mt-8 w-full sm:mt-10">
          <Empty className="border border-dashed border-border/80 bg-card px-6 py-14 shadow-sm shadow-primary/5">
            <EmptyHeader>
              <EmptyMedia
                variant="icon"
                className="size-12 rounded-2xl bg-primary/10 text-primary ring-1 ring-primary/10 [&_svg:not([class*='size-'])]:size-5"
              >
                <Package aria-hidden="true" />
              </EmptyMedia>
              <EmptyTitle
                id="batch-not-found-heading"
                className="text-base font-semibold"
              >
                {t("batch.notFound.title")}
              </EmptyTitle>
              <EmptyDescription>
                {t("batch.notFound.description")}
              </EmptyDescription>
            </EmptyHeader>

            <EmptyContent>
              <Button
                nativeButton={false}
                render={<Link href="/harvest-batches" />}
                className="h-10 rounded-full px-5"
              >
                <ArrowLeft aria-hidden="true" />
                {t("batch.backToList")}
              </Button>
            </EmptyContent>
          </Empty>
        </div>
      </section>
    </div>
  )
}

export { PublicBatchNotFound }
