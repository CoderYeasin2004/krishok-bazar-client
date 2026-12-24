"use client"

import { useTranslation } from "@/components/language-provider"
import { Skeleton } from "@/components/ui/skeleton"

import { PublicBatchesBackdrop } from "../_components/public-batches-backdrop"

const skeletonMotion = "motion-reduce:animate-none"

export default function HarvestBatchDetailsLoading() {
  const { t } = useTranslation()

  return (
    <div className="relative isolate min-h-[calc(100svh-6.5rem)] overflow-x-clip bg-background">
      <PublicBatchesBackdrop />

      <section
        aria-busy="true"
        aria-live="polite"
        className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-12"
      >
        <span className="sr-only">{t("states.loadingContent")}</span>

        <Skeleton
          aria-hidden="true"
          className={`h-5 w-44 rounded-full ${skeletonMotion}`}
        />

        <div
          aria-hidden="true"
          className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(21rem,0.85fr)] lg:items-start lg:gap-8"
        >
          <div className="min-w-0 space-y-6">
            <div className="overflow-hidden rounded-[1.75rem] border border-border/80 bg-card shadow-xl shadow-primary/5">
              <Skeleton
                className={`aspect-[16/10] w-full rounded-none sm:aspect-[16/9] lg:aspect-[16/10] ${skeletonMotion}`}
              />

              <div className="p-5 sm:p-7">
                <Skeleton
                  className={`h-3 w-24 rounded-full ${skeletonMotion}`}
                />
                <Skeleton
                  className={`mt-3 h-10 w-2/3 max-w-sm rounded-xl ${skeletonMotion}`}
                />

                <div className="mt-6 rounded-2xl border border-border/70 bg-secondary/40 p-4 sm:p-5">
                  <div className="flex items-end justify-between gap-4">
                    <div>
                      <Skeleton
                        className={`h-3 w-28 rounded-full ${skeletonMotion}`}
                      />
                      <Skeleton
                        className={`mt-2 h-7 w-28 rounded-lg ${skeletonMotion}`}
                      />
                    </div>
                    <div>
                      <Skeleton
                        className={`h-3 w-20 rounded-full ${skeletonMotion}`}
                      />
                      <Skeleton
                        className={`mt-2 h-4 w-20 rounded-md ${skeletonMotion}`}
                      />
                    </div>
                  </div>
                  <Skeleton
                    className={`mt-4 h-2.5 w-full rounded-full ${skeletonMotion}`}
                  />
                </div>

                <div className="mt-6 border-t border-border/70 pt-6">
                  <Skeleton
                    className={`h-6 w-36 rounded-lg ${skeletonMotion}`}
                  />

                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {Array.from({ length: 4 }, (_, index) => (
                      <div
                        key={index}
                        className="flex items-start gap-3 rounded-2xl border border-border/70 bg-secondary/35 p-4"
                      >
                        <Skeleton
                          className={`size-10 shrink-0 rounded-xl ${skeletonMotion}`}
                        />
                        <div className="min-w-0 flex-1">
                          <Skeleton
                            className={`h-3 w-20 rounded-full ${skeletonMotion}`}
                          />
                          <Skeleton
                            className={`mt-2 h-4 w-28 rounded-md ${skeletonMotion}`}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-[1.5rem] border border-border/80 bg-card p-5 shadow-sm shadow-primary/5 sm:p-6">
              <div className="flex items-center gap-3">
                <Skeleton
                  className={`size-10 shrink-0 rounded-xl ${skeletonMotion}`}
                />
                <Skeleton
                  className={`h-6 w-40 rounded-lg ${skeletonMotion}`}
                />
              </div>
              <Skeleton
                className={`mt-4 h-4 w-full rounded-full ${skeletonMotion}`}
              />
              <Skeleton
                className={`mt-2.5 h-4 w-5/6 rounded-full ${skeletonMotion}`}
              />
            </div>

            <div className="rounded-[1.5rem] border border-border/80 bg-card p-5 shadow-sm shadow-primary/5 sm:p-6">
              <div className="flex items-center gap-3">
                <Skeleton
                  className={`size-10 shrink-0 rounded-xl ${skeletonMotion}`}
                />
                <Skeleton
                  className={`h-6 w-44 rounded-lg ${skeletonMotion}`}
                />
              </div>
              <div className="mt-4 flex items-start gap-3 rounded-2xl border border-border/70 bg-secondary/35 p-4">
                <Skeleton
                  className={`size-11 shrink-0 rounded-full ${skeletonMotion}`}
                />
                <div className="min-w-0 flex-1">
                  <Skeleton
                    className={`h-3 w-16 rounded-full ${skeletonMotion}`}
                  />
                  <Skeleton
                    className={`mt-2 h-5 w-36 rounded-md ${skeletonMotion}`}
                  />
                  <Skeleton
                    className={`mt-2 h-4 w-48 rounded-full ${skeletonMotion}`}
                  />
                </div>
              </div>
            </div>
          </div>

          <div>
            <div className="rounded-[1.75rem] border border-border/80 bg-card p-5 shadow-xl shadow-primary/10 sm:p-6">
              <Skeleton
                className={`h-3 w-32 rounded-full ${skeletonMotion}`}
              />
              <Skeleton
                className={`mt-3 h-7 w-48 max-w-full rounded-lg ${skeletonMotion}`}
              />
              <Skeleton
                className={`mt-2 h-4 w-full rounded-full ${skeletonMotion}`}
              />

              <div className="mt-5 flex items-end justify-between gap-4 border-y border-border/70 py-4">
                <div>
                  <Skeleton
                    className={`h-3 w-24 rounded-full ${skeletonMotion}`}
                  />
                  <Skeleton
                    className={`mt-2 h-9 w-28 rounded-lg ${skeletonMotion}`}
                  />
                </div>
                <Skeleton
                  className={`h-6 w-20 rounded-full ${skeletonMotion}`}
                />
              </div>

              <div className="mt-4 space-y-3">
                <div className="flex items-center justify-between gap-4">
                  <Skeleton
                    className={`h-4 w-24 rounded-full ${skeletonMotion}`}
                  />
                  <Skeleton
                    className={`h-4 w-16 rounded-md ${skeletonMotion}`}
                  />
                </div>
                <div className="flex items-center justify-between gap-4">
                  <Skeleton
                    className={`h-4 w-28 rounded-full ${skeletonMotion}`}
                  />
                  <Skeleton
                    className={`h-4 w-14 rounded-md ${skeletonMotion}`}
                  />
                </div>
              </div>

              <div className="mt-5 space-y-2">
                <Skeleton
                  className={`h-4 w-28 rounded-full ${skeletonMotion}`}
                />
                <div className="flex items-center gap-2">
                  <Skeleton
                    className={`size-11 shrink-0 rounded-xl ${skeletonMotion}`}
                  />
                  <Skeleton
                    className={`h-11 flex-1 rounded-xl ${skeletonMotion}`}
                  />
                  <Skeleton
                    className={`size-11 shrink-0 rounded-xl ${skeletonMotion}`}
                  />
                </div>
              </div>

              <div className="mt-5 rounded-2xl border border-border/70 bg-secondary/40 p-4">
                <Skeleton
                  className={`h-3 w-28 rounded-full ${skeletonMotion}`}
                />
                <Skeleton
                  className={`mt-3 h-4 w-full rounded-full ${skeletonMotion}`}
                />
                <Skeleton
                  className={`mt-2.5 h-4 w-full rounded-full ${skeletonMotion}`}
                />
                <Skeleton
                  className={`mt-2.5 h-5 w-2/3 rounded-md ${skeletonMotion}`}
                />
              </div>

              <Skeleton
                className={`mt-5 h-12 w-full rounded-full ${skeletonMotion}`}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
