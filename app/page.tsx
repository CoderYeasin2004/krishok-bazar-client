"use client"

import Link from "next/link"
import {
  ArrowRight,
  CalendarDays,
  Home,
  Leaf,
  Sprout,
  type LucideIcon,
} from "lucide-react"

import { WhyBuyDirect } from "@/components/home/why-buy-direct"
import { useTranslation } from "@/components/language-provider"
import { Reveal } from "@/components/motion/reveal"
import { Button } from "@/components/ui/button"
import type { TranslationKey } from "@/lib/i18n"

const steps: TranslationKey[] = [
  "home.hero.steps.choose",
  "home.hero.steps.preorder",
  "home.hero.steps.receive",
]

const values: {
  icon: LucideIcon
  titleKey: TranslationKey
  descriptionKey: TranslationKey
}[] = [
  {
    icon: CalendarDays,
    titleKey: "home.values.reserved.title",
    descriptionKey: "home.values.reserved.description",
  },
  {
    icon: Leaf,
    titleKey: "home.values.direct.title",
    descriptionKey: "home.values.direct.description",
  },
  {
    icon: Home,
    titleKey: "home.values.fresh.title",
    descriptionKey: "home.values.fresh.description",
  },
]

export default function Page() {
  const { t } = useTranslation()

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
              {t("home.hero.badge")}
            </p>

            <h1
              className="kb-fade-up mt-6 max-w-xl text-4xl leading-[1.05] font-semibold tracking-[-0.04em] text-foreground sm:text-5xl lg:text-6xl"
              style={{ animationDelay: "80ms" }}
            >
              {t("home.hero.titleLead")}{" "}
              <span className="text-primary">{t("home.hero.titleAccent")}</span>
            </h1>

            <p
              className="kb-fade-up mt-5 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg"
              style={{ animationDelay: "170ms" }}
            >
              {t("home.hero.description")}
            </p>

            <div
              className="kb-fade-up mt-8 flex flex-wrap items-center gap-3"
              style={{ animationDelay: "280ms" }}
            >
              <Button
                render={<Link href="/harvest-batches" />}
                className="h-11 rounded-full px-6 text-sm font-medium shadow-sm transition-all duration-200 ease-out hover:bg-primary/90 motion-safe:hover:scale-[1.02] motion-safe:active:scale-[0.98]"
              >
                {t("home.hero.browse")}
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
                {t("home.hero.howItWorks")}
              </Button>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="relative overflow-hidden rounded-[2rem] bg-primary p-7 text-primary-foreground shadow-xl dark:bg-accent dark:text-foreground dark:ring-1 dark:ring-primary/20 sm:p-9">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 -right-20 size-64 rounded-full border border-primary-foreground/10 dark:border-primary/15"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -bottom-24 size-56 rounded-full bg-primary-foreground/10 blur-2xl dark:bg-primary/10"
              />

              <p className="relative flex items-center gap-2.5 text-[0.6875rem] font-medium tracking-[0.18em] text-primary-foreground/70 uppercase dark:text-muted-foreground">
                <Leaf
                  className="size-4 text-primary-foreground/80 dark:text-primary/80"
                  aria-hidden="true"
                />
                {t("home.hero.cardEyebrow")}
              </p>

              <p className="relative mt-14 text-3xl leading-[1.15] font-semibold tracking-[-0.03em] sm:text-[2.125rem]">
                {t("home.hero.cardTitleLead")}
                <br />
                <span className="text-primary-foreground/70 dark:text-accent-foreground/75">
                  {t("home.hero.cardTitleAccent")}
                </span>
              </p>

              <ol className="relative mt-10 space-y-4 border-t border-primary-foreground/15 pt-6 text-sm dark:border-primary/20">
                {steps.map((stepKey, index) => (
                  <li key={stepKey} className="flex items-center gap-3">
                    <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary-foreground/10 text-xs font-semibold text-primary-foreground dark:bg-primary/15 dark:text-accent-foreground">
                      {index + 1}
                    </span>
                    <span className="text-primary-foreground/85 dark:text-foreground/85">
                      {t(stepKey)}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      <section
        id="how-it-works"
        className="border-t border-border/70 bg-card/40"
      >
        <h2 className="sr-only">{t("home.values.heading")}</h2>
        <div className="mx-auto grid max-w-7xl gap-4 px-4 py-10 sm:grid-cols-3 sm:px-6 lg:px-8">
          {values.map((value, index) => {
            const Icon = value.icon

            return (
              <Reveal
                key={value.titleKey}
                delay={index * 100}
                className="h-full"
              >
                <div className="group flex h-full gap-4 rounded-2xl p-4 transition-colors duration-200 hover:bg-accent/50">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent text-primary transition-transform duration-200 ease-out motion-safe:group-hover:scale-105">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold text-foreground">
                      {t(value.titleKey)}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {t(value.descriptionKey)}
                    </p>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </section>

      <WhyBuyDirect />
    </>
  )
}
