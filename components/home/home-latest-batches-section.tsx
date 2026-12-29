"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { useTranslation } from "@/components/language-provider"
import { Reveal } from "@/components/motion/reveal"
import { Button } from "@/components/ui/button"
import type { PublicBatch } from "@/lib/types/public-batches"

import { PublicBatchCard } from "@/app/harvest-batches/_components/public-batch-card"
import { PublicBatchesEmpty } from "@/app/harvest-batches/_components/public-batches-empty"
import { PublicBatchesError } from "@/app/harvest-batches/_components/public-batches-error"

type HomeLatestBatchesSectionProps = {
  batches: PublicBatch[]
  error?: string | null
}

export default function HomeLatestBatchesSection({
  batches,
  error = null,
}: HomeLatestBatchesSectionProps) {
  const { t } = useTranslation()
  const hasBatches = batches.length > 0

  return (
    <section
      id="latest-batches"
      aria-labelledby="latest-batches-heading"
      className="border-t border-border/70 bg-card/40"
    >
      <Reveal>
        <div className="mx-auto max-w-6xl px-4 pt-12 pb-16 sm:px-6 sm:pt-16 sm:pb-20 lg:px-8 lg:pt-20 lg:pb-24">
          <div className="mx-auto max-w-2xl text-center mb-6 sm:mb-8">
            <h2
              id="latest-batches-heading"
              className="kb-fade-up text-balance text-3xl leading-[1.08] font-semibold tracking-[-0.035em] text-foreground sm:text-4xl lg:text-[2.75rem]"
            >
              {t("home.latestBatches.title")}
            </h2>
            <p
              className="kb-fade-up mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
              style={{ animationDelay: "140ms" }}
            >
              {t("home.latestBatches.subtitle")}
            </p>
          </div>
        </div>
      </Reveal>

      {error ? (
        <PublicBatchesError message={error} />
      ) : (
        <>
          {hasBatches ? (
            <div className="mx-auto mt-8 grid max-w-6xl gap-x-4 gap-y-5 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-3 lg:px-8">
              {batches.map((batch, index) => (
                <div
                  key={batch.id || `${batch.cropName}-${index}`}
                  className="w-full max-w-[350px] mx-auto"
                >
                  <PublicBatchCard batch={batch} compact />
                </div>
              ))}
            </div>
          ) : (
            <PublicBatchesEmpty />
          )}

          {hasBatches && (
            <div className="mt-10 pb-12 sm:pb-16 lg:pb-20 flex justify-center">
              <Button
                nativeButton={false}
                render={<Link href="/harvest-batches" />}
                className="h-11 rounded-full px-6 text-sm font-medium shadow-sm"
              >
                {t("home.latestBatches.viewAll")}
                <ArrowRight className="size-4 ml-2" aria-hidden="true" />
              </Button>
            </div>
          )}
        </>
      )}
    </section>
  )
}
