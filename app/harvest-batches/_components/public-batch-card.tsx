"use client"

import * as React from "react"
import Link from "next/link"
import {
  ArrowRight,
  CalendarDays,
  Leaf,
  MapPin,
  Sprout,
  UserRound,
  Warehouse,
} from "lucide-react"

import { useTranslation } from "@/components/language-provider"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import type { TranslationKey } from "@/lib/i18n"
import type { PublicBatch } from "@/lib/types/public-batches"
import { cn } from "@/lib/utils"

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  day: "numeric",
  month: "short",
  timeZone: "UTC",
  year: "numeric",
})

const kgFormatter = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 1,
})

const bdtFormatter = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 2,
})

const categoryTranslationKeys: Record<string, TranslationKey> = {
  fruit: "category.fruits",
  fruits: "category.fruits",
  vegetable: "category.vegetables",
  vegetables: "category.vegetables",
  "rice & grain": "category.riceGrains",
  "rice & grains": "category.riceGrains",
  "rice-grains": "category.riceGrains",
  grain: "category.riceGrains",
  fish: "category.fish",
  "honey & dairy": "category.honeyDairy",
  dairy: "category.honeyDairy",
  spice: "category.spices",
  spices: "category.spices",
}

function formatKg(value: number | null, unit: string) {
  if (value === null || !Number.isFinite(value)) {
    return "—"
  }

  return `${kgFormatter.format(value)} ${unit}`
}

function formatPrice(value: number | null) {
  if (value === null || !Number.isFinite(value)) {
    return "—"
  }

  return `৳${bdtFormatter.format(value)}`
}

function formatDate(value: string | null) {
  if (!value) {
    return "—"
  }

  const parsedDate = new Date(value)

  if (Number.isNaN(parsedDate.getTime())) {
    return "—"
  }

  return dateFormatter.format(parsedDate)
}

function getCategoryLabel(
  category: string,
  translate: (key: TranslationKey) => string
) {
  const trimmed = category.trim()

  if (!trimmed) {
    return null
  }

  const key = categoryTranslationKeys[trimmed.toLowerCase()]

  return key ? translate(key) : trimmed
}

function PublicBatchCard({
  batch,
  compact = false,
}: {
  batch: PublicBatch
  compact?: boolean
}) {
  const { t } = useTranslation()
  const imageRef = React.useRef<HTMLImageElement>(null)
  const [failedImageUrl, setFailedImageUrl] = React.useState<string | null>(
    null
  )

  const imageUrl = batch.imageUrl
  const showImage = Boolean(imageUrl) && failedImageUrl !== imageUrl
  const categoryLabel = getCategoryLabel(batch.category, t)
  const cropName = batch.cropName || "—"
  const kgUnit = t("common.units.kg")
  const isSoldOut = batch.availableKg !== null && batch.availableKg <= 0
  const detailsHref = batch.id
    ? `/harvest-batches/${encodeURIComponent(batch.id)}`
    : null
  const imageAlt =
    cropName !== "—"
      ? `${cropName} — ${t("nav.harvestBatches")}`
      : t("nav.harvestBatches")
  const metaRowClass = cn("flex items-center", compact ? "gap-2" : "gap-2.5")
  const metaLabelClass = cn(
    "flex shrink-0 items-center text-muted-foreground",
    compact ? "gap-2" : "gap-2.5"
  )

  React.useEffect(() => {
    const image = imageRef.current

    if (
      imageUrl &&
      image?.complete &&
      image.naturalWidth === 0
    ) {
      setFailedImageUrl(imageUrl)
    }
  }, [imageUrl])

  return (
    <article
      className={cn(
        "group flex h-full flex-col overflow-hidden border border-border/80 bg-card shadow-sm shadow-primary/5 transition-[border-color,box-shadow,translate] duration-300 ease-out hover:border-primary/30 hover:shadow-xl hover:shadow-primary/10 motion-safe:hover:-translate-y-1 motion-reduce:transition-none dark:hover:border-primary/30",
        compact ? "rounded-[1.25rem]" : "rounded-[1.5rem]"
      )}
    >
      <div className="relative">
        <div
          className={cn(
            "relative w-full overflow-hidden bg-accent/60",
            compact ? "h-44 sm:h-[168px]" : "aspect-[16/10]"
          )}
        >
          {showImage && imageUrl ? (
            <img
              ref={imageRef}
              src={imageUrl}
              alt={imageAlt}
              loading="lazy"
              decoding="async"
              onError={() => setFailedImageUrl(imageUrl)}
              className="size-full object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.04] motion-reduce:transition-none"
            />
          ) : (
            <div
              aria-hidden="true"
              className="flex size-full items-center justify-center bg-linear-to-br from-accent via-secondary/70 to-primary/10 text-primary"
            >
              <Sprout
                className={cn("opacity-70", compact ? "size-10" : "size-12")}
              />
            </div>
          )}
        </div>

        {categoryLabel ? (
          <Badge
            variant="secondary"
            className={cn(
              "absolute border border-border/70 bg-background/90 text-foreground shadow-sm backdrop-blur-sm",
              compact ? "top-3 left-3" : "top-4 left-4"
            )}
          >
            <Leaf aria-hidden="true" />
            {categoryLabel}
          </Badge>
        ) : null}

        {isSoldOut ? (
          <Badge
            variant="secondary"
            className={cn(
              "absolute border border-destructive/20 bg-background/90 text-destructive shadow-sm backdrop-blur-sm",
              compact ? "top-3 right-3" : "top-4 right-4"
            )}
          >
            {t("batch.soldOut")}
          </Badge>
        ) : null}
      </div>

      <div
        className={cn(
          "flex flex-1 flex-col",
          compact ? "p-4 sm:p-5" : "p-5 sm:p-6"
        )}
      >
        <h2
          className={cn(
            "text-balance font-semibold tracking-[-0.02em] text-foreground",
            compact ? "text-lg leading-snug" : "text-xl"
          )}
        >
          {cropName}
        </h2>

        <dl
          className={cn(
            "text-sm",
            compact ? "mt-3 space-y-2" : "mt-4 space-y-2.5"
          )}
        >
          <div className={metaRowClass}>
            <dt className={metaLabelClass}>
              <MapPin
                className="size-4 shrink-0 text-primary"
                aria-hidden="true"
              />
              {t("profile.district")}
            </dt>
            <dd
              className="min-w-0 truncate font-medium text-foreground"
              title={batch.district ?? undefined}
            >
              {batch.district ?? "—"}
            </dd>
          </div>

          <div className={metaRowClass}>
            <dt className={metaLabelClass}>
              <Warehouse
                className="size-4 shrink-0 text-primary"
                aria-hidden="true"
              />
              {t("batch.farm")}
            </dt>
            <dd
              className="min-w-0 truncate font-medium text-foreground"
              title={batch.farmName ?? undefined}
            >
              {batch.farmName ?? "—"}
            </dd>
          </div>

          <div className={metaRowClass}>
            <dt className={metaLabelClass}>
              <UserRound
                className="size-4 shrink-0 text-primary"
                aria-hidden="true"
              />
              {t("batch.farmer")}
            </dt>
            <dd
              className="min-w-0 truncate font-medium text-foreground"
              title={batch.operatorName ?? undefined}
            >
              {batch.operatorName ?? "—"}
            </dd>
          </div>

          <div className={metaRowClass}>
            <dt className={metaLabelClass}>
              <CalendarDays
                className="size-4 shrink-0 text-primary"
                aria-hidden="true"
              />
              {t("harvest.harvestedOn")}
            </dt>
            <dd className="min-w-0 truncate font-medium text-foreground">
              {formatDate(batch.harvestDate)}
            </dd>
          </div>
        </dl>

        <div
          className={cn(
            "grid grid-cols-2",
            compact ? "mt-4 gap-2" : "mt-5 gap-2.5"
          )}
        >
          <div
            className={cn(
              "border border-border/70 bg-secondary/40",
              compact ? "rounded-lg p-2.5" : "rounded-xl p-3"
            )}
          >
            <p className="text-[0.6875rem] font-medium tracking-wide text-muted-foreground uppercase">
              {t("batch.availableQuantity")}
            </p>
            <p className="mt-1 text-sm font-semibold text-foreground">
              {formatKg(batch.availableKg, kgUnit)}
            </p>
            <p className="mt-0.5 text-[0.6875rem] font-normal text-muted-foreground">
              {t("batch.total")}: {formatKg(batch.totalKg, kgUnit)}
            </p>
          </div>

          <div
            className={cn(
              "border border-border/70 bg-secondary/40",
              compact ? "rounded-lg p-2.5" : "rounded-xl p-3"
            )}
          >
            <p className="text-[0.6875rem] font-medium tracking-wide text-muted-foreground uppercase">
              {t("batch.pricePerKg")}
            </p>
            <p className="mt-1 text-sm font-semibold text-foreground">
              {formatPrice(batch.pricePerKg)}
              {batch.pricePerKg !== null ? (
                <span className="text-xs font-normal text-muted-foreground">
                  {" "}
                  / {kgUnit}
                </span>
              ) : null}
            </p>
          </div>
        </div>

        <div className={compact ? "mt-auto pt-3" : "mt-3"}>
          {detailsHref ? (
            <Button
              nativeButton={false}
              variant="outline"
              render={<Link href={detailsHref} />}
              className="h-10 w-full rounded-full border-primary/20 bg-background/80 text-sm font-medium text-primary transition-all duration-200 ease-out hover:border-primary/40 hover:bg-accent hover:text-accent-foreground motion-safe:hover:gap-2.5"
            >
              {t("common.actions.viewDetails")}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
          ) : (
            <Button
              type="button"
              variant="outline"
              disabled
              className="h-10 w-full rounded-full border-primary/20 text-sm font-medium"
            >
              {t("common.actions.viewDetails")}
            </Button>
          )}
        </div>
      </div>
    </article>
  )
}

export { PublicBatchCard }
