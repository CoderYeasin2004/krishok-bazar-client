"use client"

import { Sprout } from "lucide-react"

import { useTranslation } from "@/components/language-provider"
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"

function PublicBatchesEmpty() {
  const { t } = useTranslation()

  return (
    <div className="mx-auto mt-10 max-w-xl sm:mt-12">
      <Empty className="border border-dashed border-border/80 bg-muted/20 px-6 py-14">
        <EmptyHeader>
          <EmptyMedia
            variant="icon"
            className="size-12 rounded-2xl bg-primary/10 text-primary ring-1 ring-primary/10 [&_svg:not([class*='size-'])]:size-5"
          >
            <Sprout aria-hidden="true" />
          </EmptyMedia>
          <EmptyTitle className="text-base font-semibold">
            {t("harvest.empty.title")}
          </EmptyTitle>
          <EmptyDescription>
            {t("harvest.empty.description")}
          </EmptyDescription>
        </EmptyHeader>
      </Empty>
    </div>
  )
}

export { PublicBatchesEmpty }
