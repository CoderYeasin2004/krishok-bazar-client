import Link from "next/link"
import { ArrowRight, Leaf, Sprout } from "lucide-react"

import { Button } from "@/components/ui/button"

const steps = [
  "Choose a harvest batch",
  "Place your pre-order",
  "Receive it fresh at home",
]

export default function Page() {
  return (
    <>
      <section className="relative isolate overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
        >
          <div
            className="kb-hero-zoom absolute inset-0 bg-cover bg-center bg-no-repeat"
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
            <p className="kb-fade-up inline-flex items-center gap-2 rounded-full border border-primary/10 bg-accent px-3.5 py-1.5 text-xs font-medium tracking-wide text-accent-foreground">
              <Sprout className="size-3.5" aria-hidden="true" />
              Farm-to-home harvest pre-orders
            </p>

            <h1
              className="kb-fade-up mt-6 max-w-xl text-4xl leading-[1.05] font-semibold tracking-[-0.04em] text-foreground sm:text-5xl lg:text-6xl"
              style={{ animationDelay: "80ms" }}
            >
              Fresh harvests,{" "}
              <span className="text-primary">pre-ordered with care.</span>
            </h1>

            <p
              className="kb-fade-up mt-5 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg"
              style={{ animationDelay: "170ms" }}
            >
              Krishok Bazar connects your kitchen directly with Bangladeshi
              farms. Reserve the season&apos;s harvest before it leaves the
              field and receive it at its freshest.
            </p>

            <div
              className="kb-fade-up mt-8 flex flex-wrap items-center gap-3"
              style={{ animationDelay: "280ms" }}
            >
              <Button
                render={<Link href="/harvest-batches" />}
                className="h-11 rounded-full px-6 text-sm font-medium shadow-sm transition-all duration-200 ease-out hover:bg-primary/90 motion-safe:hover:scale-[1.02] motion-safe:active:scale-[0.98]"
              >
                Browse harvest batches
                <ArrowRight
                  className="size-4 transition-transform duration-200 ease-out motion-safe:group-hover/button:translate-x-0.5"
                  aria-hidden="true"
                />
              </Button>
              <Button
                variant="outline"
                render={<Link href="#how-it-works" />}
                className="h-11 rounded-full border-border bg-transparent px-6 text-sm font-medium text-foreground transition-all duration-200 ease-out hover:bg-secondary hover:text-primary motion-safe:hover:scale-[1.02] motion-safe:active:scale-[0.98]"
              >
                How it works
              </Button>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="relative overflow-hidden rounded-[2rem] bg-primary p-7 text-primary-foreground shadow-xl sm:p-9">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 -right-20 size-64 rounded-full border border-primary-foreground/10"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -bottom-24 size-56 rounded-full bg-primary-foreground/10 blur-2xl"
              />

              <p className="relative flex items-center gap-2.5 text-[0.6875rem] font-medium tracking-[0.18em] text-primary-foreground/70 uppercase">
                <Leaf
                  className="size-4 text-primary-foreground/80"
                  aria-hidden="true"
                />
                The Krishok Bazar way
              </p>

              <p className="relative mt-14 text-3xl leading-[1.15] font-semibold tracking-[-0.03em] sm:text-[2.125rem]">
                Know what&apos;s growing.
                <br />
                <span className="text-primary-foreground/70">
                  Reserve it before it&apos;s picked.
                </span>
              </p>

              <ol className="relative mt-10 space-y-4 border-t border-primary-foreground/15 pt-6 text-sm">
                {steps.map((step, index) => (
                  <li key={step} className="flex items-center gap-3">
                    <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary-foreground/10 text-xs font-semibold text-primary-foreground">
                      {index + 1}
                    </span>
                    <span className="text-primary-foreground/85">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
