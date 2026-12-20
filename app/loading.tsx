"use client"

import { useTranslation } from "@/components/language-provider"
import { Skeleton } from "@/components/ui/skeleton"
import { cn } from "@/lib/utils"

function Block({ className }: { className?: string }) {
  return (
    <Skeleton
      aria-hidden="true"
      className={cn("motion-reduce:animate-none", className)}
    />
  )
}

const harvestTitleWidths = [
  "w-2/3",
  "w-3/4",
  "w-1/2",
  "w-4/5",
  "w-3/5",
  "w-2/3",
]

const benefitTitleWidths = ["w-3/4", "w-1/2", "w-1/2", "w-4/5"]

function HeroSkeleton() {
  return (
    <section
      aria-hidden="true"
      className="relative isolate overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('/images/farm-background.png')",
          }}
        />
        <div className="absolute inset-0 bg-background/35 dark:bg-background/70" />
        <div className="absolute inset-0 bg-linear-to-r from-background/85 via-background/45 to-background/10 dark:from-background/80 dark:via-background/45 dark:to-background/20" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-linear-to-t from-background to-transparent" />
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-8 lg:py-24">
        <div>
          <Block className="h-7 w-60 max-w-full rounded-full" />

          <div className="mt-6 max-w-xl space-y-3">
            <Block className="h-10 w-[72%] rounded-xl sm:h-[3.15rem] lg:h-[3.95rem]" />
            <Block className="h-10 w-full max-w-[30rem] rounded-xl sm:h-[3.15rem] lg:h-[3.95rem]" />
          </div>

          <div className="mt-5 max-w-lg space-y-3">
            <Block className="h-4 w-full sm:h-4.5" />
            <Block className="h-4 w-[96%] sm:h-4.5" />
            <Block className="h-4 w-[68%] sm:h-4.5" />
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Block className="h-11 w-56 max-w-full rounded-full" />
            <Block className="h-11 w-36 rounded-full" />
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="relative min-h-[24.5rem] overflow-hidden rounded-[2rem] bg-primary p-7 shadow-xl sm:min-h-[25.25rem] sm:p-9">
            <div className="pointer-events-none absolute -top-20 -right-20 size-64 rounded-full border border-primary-foreground/10" />
            <div className="pointer-events-none absolute -right-10 -bottom-24 size-56 rounded-full bg-primary-foreground/10 blur-2xl" />

            <Block className="h-4 w-44 max-w-full rounded-full bg-primary-foreground/20" />

            <div className="mt-14 space-y-3">
              <Block className="h-9 w-[68%] rounded-lg bg-primary-foreground/25" />
              <Block className="h-9 w-full max-w-[27rem] rounded-lg bg-primary-foreground/15" />
            </div>

            <div className="mt-10 space-y-4 border-t border-primary-foreground/15 pt-6">
              {Array.from({ length: 3 }, (_, index) => (
                <div key={index} className="flex items-center gap-3">
                  <Block className="size-7 shrink-0 rounded-full bg-primary-foreground/15" />
                  <Block
                    className={cn(
                      "h-4 rounded-full bg-primary-foreground/20",
                      index === 0
                        ? "w-[62%]"
                        : index === 1
                          ? "w-[54%]"
                          : "w-[68%]"
                    )}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function HarvestBatchesSkeleton() {
  return (
    <section
      aria-hidden="true"
      className="relative isolate overflow-hidden border-t border-border/70 bg-background"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-32 left-1/2 h-72 w-[52rem] -translate-x-1/2 rounded-[100%] bg-primary/5 blur-3xl dark:bg-primary/10" />
        <div className="absolute right-0 bottom-0 size-72 translate-x-1/3 rounded-full bg-chart-5/10 blur-3xl" />
        <div className="absolute -bottom-24 -left-20 size-72 rounded-full bg-chart-2/5 blur-3xl dark:bg-chart-2/10" />
      </div>

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <Block className="mx-auto h-7 w-52 max-w-full rounded-full" />
          <div className="mt-5 space-y-3">
            <Block className="mx-auto h-8 w-[88%] max-w-md rounded-xl sm:h-10 sm:max-w-lg lg:h-11 lg:max-w-xl" />
            <Block className="mx-auto h-8 w-1/2 max-w-[14rem] rounded-xl sm:hidden" />
          </div>
          <div className="mt-4 space-y-2.5">
            <Block className="mx-auto h-4 w-full max-w-xl" />
            <Block className="mx-auto h-4 w-3/4 max-w-md" />
          </div>
        </div>

        <div className="mt-12 grid gap-5 sm:mt-14 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-6">
          {Array.from({ length: 6 }, (_, index) => (
            <article
              key={index}
              className="flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-border/80 bg-card shadow-sm shadow-primary/5"
            >
              <Block className="aspect-[16/10] w-full rounded-none" />

              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <Block
                  className={cn(
                    "h-5 rounded-lg sm:h-6",
                    harvestTitleWidths[index]
                  )}
                />

                <div className="mt-3.5 space-y-2.5">
                  <div className="flex items-center gap-2">
                    <Block className="size-4 shrink-0 rounded-full" />
                    <Block className="h-3.5 w-24 max-w-full rounded-full" />
                  </div>
                  <div className="flex items-center gap-2">
                    <Block className="size-4 shrink-0 rounded-full" />
                    <Block className="h-3.5 w-32 max-w-full rounded-full" />
                  </div>
                </div>

                <div className="mt-4 flex items-center gap-2.5">
                  <Block className="size-6 shrink-0 rounded-full" />
                  <Block className="h-3.5 w-28 max-w-full rounded-full" />
                </div>

                <div className="mt-5 grid grid-cols-2 gap-2.5">
                  <div className="rounded-xl border border-border/70 bg-secondary/40 p-3">
                    <Block className="h-2.5 w-14 rounded-full" />
                    <Block className="mt-2 h-4 w-20 max-w-full rounded-md" />
                  </div>
                  <div className="rounded-xl border border-border/70 bg-secondary/40 p-3">
                    <Block className="h-2.5 w-16 max-w-full rounded-full" />
                    <Block className="mt-2 h-4 w-16 max-w-full rounded-md" />
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-end">
                  <Block className="mt-5 h-10 w-full rounded-full" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function HowItWorksSkeleton() {
  return (
    <section
      aria-hidden="true"
      className="border-t border-border/70 bg-card/40"
    >
      <div className="mx-auto grid max-w-7xl gap-4 px-4 py-10 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        {Array.from({ length: 4 }, (_, index) => (
          <div
            key={index}
            className="flex h-full gap-4 rounded-2xl p-4"
          >
            <Block className="size-10 shrink-0 rounded-xl" />
            <div className="min-w-0 flex-1">
              <Block
                className={cn(
                  "h-4 rounded-md",
                  index % 2 === 0 ? "w-36 max-w-full" : "w-32 max-w-full"
                )}
              />
              <Block className="mt-2.5 h-3.5 w-full rounded-full" />
              <Block className="mt-2 h-3.5 w-4/5 rounded-full" />
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

function WhyBuyDirectSkeleton() {
  return (
    <section
      aria-hidden="true"
      className="relative isolate overflow-hidden border-t border-border/70 bg-background"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-32 left-1/2 h-72 w-[52rem] -translate-x-1/2 rounded-[100%] bg-primary/5 blur-3xl dark:bg-primary/10" />
        <div className="absolute right-0 bottom-0 size-72 translate-x-1/3 rounded-full bg-chart-5/10 blur-3xl" />
        <div className="absolute -bottom-24 -left-20 size-72 rounded-full bg-chart-2/5 blur-3xl dark:bg-chart-2/10" />
      </div>

      <div className="mx-auto max-w-7xl px-4 pt-16 pb-2 sm:px-6 sm:pt-20 sm:pb-4 lg:px-8 lg:pt-24 lg:pb-6">
        <div className="mx-auto max-w-2xl text-center">
          <Block className="mx-auto h-7 w-48 max-w-full rounded-full" />
          <div className="mt-5 space-y-3">
            <Block className="mx-auto h-8 w-[88%] max-w-md rounded-xl sm:h-10 sm:max-w-lg lg:h-11 lg:max-w-xl" />
            <Block className="mx-auto h-8 w-1/2 max-w-[14rem] rounded-xl sm:hidden" />
          </div>
          <div className="mt-4 space-y-2.5">
            <Block className="mx-auto h-4 w-full max-w-xl" />
            <Block className="mx-auto h-4 w-3/4 max-w-md" />
          </div>
        </div>

        <div className="mt-12 grid gap-4 sm:mt-14 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-5">
          {Array.from({ length: 4 }, (_, index) => (
            <article
              key={index}
              className="relative flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-border/80 bg-card p-6 shadow-sm shadow-primary/5 sm:p-7"
            >
              <div className="relative flex items-start justify-between gap-4">
                <Block className="size-12 shrink-0 rounded-2xl" />
                <Block className="h-3 w-6 rounded-full" />
              </div>

              <div className="relative mt-6 flex flex-1 flex-col">
                <Block
                  className={cn(
                    "h-5 rounded-lg sm:h-6",
                    benefitTitleWidths[index]
                  )}
                />
                <div className="mt-2.5 space-y-2">
                  <Block className="h-3.5 w-full rounded-full" />
                  <Block className="h-3.5 w-4/5 rounded-full" />
                </div>
                <Block className="mt-6 h-px w-10 rounded-full" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function Loading() {
  const { t } = useTranslation()

  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy="true"
      aria-label={t("states.loadingHomepageAria")}
    >
      <span className="sr-only">{t("states.loadingHomepage")}</span>
      <HeroSkeleton />
      <HarvestBatchesSkeleton />
      <HowItWorksSkeleton />
      <WhyBuyDirectSkeleton />
    </div>
  )
}
