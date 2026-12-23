"use client"

import { Leaf } from "lucide-react"

import { useTranslation } from "@/components/language-provider"

function PublicBatchesHeader() {
  const { t } = useTranslation()

  return (
    <header className="mx-auto max-w-3xl text-center">
      <p className="kb-fade-up inline-flex items-center gap-2 rounded-full border border-primary/10 bg-accent px-3.5 py-1.5 text-xs font-medium tracking-wide text-accent-foreground">
        <Leaf className="size-3.5" aria-hidden="true" />
        {t("home.hero.badge")}
      </p>
      <h1
        id="harvest-batches-heading"
        className="kb-fade-up mt-5 text-balance text-3xl leading-[1.08] font-semibold tracking-[-0.035em] text-foreground sm:text-4xl lg:text-[2.75rem]"
        style={{ animationDelay: "70ms" }}
      >
        {t("harvest.title")}
      </h1>
      <p
        className="kb-fade-up mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
        style={{ animationDelay: "140ms" }}
      >
        {t("harvest.subtitle")}
      </p>
    </header>
  )
}

export { PublicBatchesHeader }
