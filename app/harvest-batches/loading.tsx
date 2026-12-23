"use client"

import { useTranslation } from "@/components/language-provider"
import { Skeleton } from "@/components/ui/skeleton"

import { PublicBatchesBackdrop } from "./_components/public-batches-backdrop"

export default function HarvestBatchesLoading() {
  const { t } = useTranslation()

  return (
    <div className="relative isolate min-h-[calc(100svh-6.5rem)] overflow-hidden bg-background">
      <PublicBatchesBackdrop />

      <section
        aria-busy="true"
        aria-live="polite"
        className="mx-auto max-w-7xl px-4 pt-12 pb-16 sm:px-6 sm:pt-16 sm:pb-20 lg:px-8 lg:pt-20 lg:pb-24"
      >
        <span className="sr-only">{t("states.loadingContent")}</span>

        <div aria-hidden="true" className="mx-auto flex max-w-3xl flex-col items-center">
          <Skeleton className="h-7 w-52 max-w-full rounded-full motion-reduce:animate-none" />
          <Skeleton className="mt-5 h-10 w-72 max-w-full rounded-xl motion-reduce:animate-none sm:h-12 sm:w-96" />
          <Skeleton className="mt-4 h-4 w-full max-w-xl rounded-full motion-reduce:animate-none" />
          <Skeleton className="mt-2 h-4 w-2/3 max-w-md rounded-full motion-reduce:animate-none" />
        </div>

        <div
          aria-hidden="true"
          className="mt-10 grid gap-5 sm:mt-12 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-6"
        >
          {Array.from({ length: 6 }, (_, index) => (
            <div
              key={index}
              className="flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-border/80 bg-card shadow-sm shadow-primary/5"
            >
              <Skeleton className="aspect-[16/10] w-full rounded-none motion-reduce:animate-none" />

              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <Skeleton className="h-6 w-2/3 rounded-lg motion-reduce:animate-none" />

                <div className="mt-4 space-y-2.5">
                  {Array.from({ length: 4 }, (_, rowIndex) => (
                    <div key={rowIndex} className="flex items-center gap-2.5">
                      <Skeleton className="size-4 shrink-0 rounded-full motion-reduce:animate-none" />
                      <Skeleton className="h-3.5 w-20 rounded-full motion-reduce:animate-none" />
                      <Skeleton
                        className={
                          rowIndex % 2 === 0
                            ? "h-3.5 w-24 rounded-full motion-reduce:animate-none"
                            : "h-3.5 w-28 rounded-full motion-reduce:animate-none"
                        }
                      />
                    </div>
                  ))}
                </div>

                <div className="mt-5 grid grid-cols-2 gap-2.5">
                  <div className="rounded-xl border border-border/70 bg-secondary/40 p-3">
                    <Skeleton className="h-2.5 w-20 rounded-full motion-reduce:animate-none" />
                    <Skeleton className="mt-2 h-4 w-16 rounded-md motion-reduce:animate-none" />
                    <Skeleton className="mt-2 h-2.5 w-24 rounded-full motion-reduce:animate-none" />
                  </div>
                  <div className="rounded-xl border border-border/70 bg-secondary/40 p-3">
                    <Skeleton className="h-2.5 w-16 rounded-full motion-reduce:animate-none" />
                    <Skeleton className="mt-2 h-4 w-20 rounded-md motion-reduce:animate-none" />
                  </div>
                </div>

                <Skeleton className="mt-5 h-10 w-full rounded-full motion-reduce:animate-none" />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
