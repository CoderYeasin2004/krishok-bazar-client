"use client"

import * as React from "react"
import Link from "next/link"
import {
  ArrowLeft,
  CalendarDays,
  Leaf,
  MapPin,
  Minus,
  Plus,
  ShoppingBasket,
  Sprout,
  UserRound,
  Warehouse,
  type LucideIcon,
} from "lucide-react"

import { useTranslation } from "@/components/language-provider"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { Spinner } from "@/components/ui/spinner"
import { createOrder, initiatePayment } from "@/lib/api/order"
import type { Language, TranslationKey } from "@/lib/i18n"
import type { PublicBatchDetail } from "@/lib/types/public-batches"
import { cn } from "@/lib/utils"

import { PublicBatchesBackdrop } from "../../_components/public-batches-backdrop"

type PublicBatchDetailData = PublicBatchDetail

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

function isFiniteNumber(value: number | null | undefined): value is number {
  return typeof value === "number" && Number.isFinite(value)
}

function formatNumber(
  value: number,
  language: Language,
  maximumFractionDigits = 1
) {
  return new Intl.NumberFormat(language === "bn" ? "bn-BD" : "en-US", {
    maximumFractionDigits,
  }).format(value)
}

function formatKg(value: number | null, language: Language, unit: string) {
  if (!isFiniteNumber(value)) {
    return null
  }

  return `${formatNumber(value, language, 1)} ${unit}`
}

function formatPrice(value: number | null, language: Language) {
  if (!isFiniteNumber(value)) {
    return null
  }

  return `৳${formatNumber(value, language, 2)}`
}

function formatDate(value: string | null, language: Language) {
  if (!value) {
    return null
  }

  const parsedDate = new Date(value)

  if (Number.isNaN(parsedDate.getTime())) {
    return null
  }

  return new Intl.DateTimeFormat(language === "bn" ? "bn-BD" : "en-US", {
    day: "numeric",
    month: "short",
    timeZone: "UTC",
    year: "numeric",
  }).format(parsedDate)
}

function toInputQuantity(value: number) {
  return Number.isInteger(value)
    ? String(value)
    : String(Number(value.toFixed(2)))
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

function DetailFact({
  icon: Icon,
  label,
  value,
}: {
  icon: LucideIcon
  label: string
  value: string
}) {
  return (
    <div className="flex items-start gap-3 rounded-2xl border border-border/70 bg-secondary/35 p-4">
      <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
        <Icon className="size-4" aria-hidden="true" />
      </span>

      <div className="min-w-0">
        <dt className="text-xs font-medium text-muted-foreground">{label}</dt>
        <dd className="mt-1 break-words text-sm font-semibold text-foreground">
          {value}
        </dd>
      </div>
    </div>
  )
}

function PublicBatchDetail({ batch }: { batch: PublicBatchDetailData }) {
  const { language, t } = useTranslation()
  const quantityId = React.useId()
  const quantityErrorId = React.useId()
  const imageRef = React.useRef<HTMLImageElement>(null)
  const [failedImageUrl, setFailedImageUrl] = React.useState<string | null>(
    null
  )
  const [orderStep, setOrderStep] = React.useState<"idle" | "creating" | "initiating" | "redirecting">("idle")
  const [orderError, setOrderError] = React.useState<string | null>(null)
  const [deliveryPhone, setDeliveryPhone] = React.useState("")
  const [deliveryDistrict, setDeliveryDistrict] = React.useState("")
  const [deliveryAddress, setDeliveryAddress] = React.useState("")

  const kgUnit = t("common.units.kg")
  const notSpecified = t("batch.notSpecified")
  const pricePerKg = isFiniteNumber(batch.pricePerKg) ? batch.pricePerKg : null
  const totalKg = isFiniteNumber(batch.totalKg)
    ? Math.max(0, batch.totalKg)
    : null
  const availableKg = isFiniteNumber(batch.availableKg)
    ? Math.max(0, batch.availableKg)
    : null
  const minOrderKg =
    isFiniteNumber(batch.minOrderKg) && batch.minOrderKg > 0
      ? batch.minOrderKg
      : null
  const deliveryCharge =
    isFiniteNumber(batch.deliveryCharge) && batch.deliveryCharge >= 0
      ? batch.deliveryCharge
      : null

  const minQuantity = minOrderKg ?? 1
  const isSoldOut = availableKg !== null && availableKg <= 0
  const minOrderExceedsAvailable =
    !isSoldOut &&
    availableKg !== null &&
    minQuantity > availableKg

  const initialQuantity = isSoldOut
    ? 0
    : minOrderExceedsAvailable && availableKg !== null
      ? availableKg
      : minQuantity

  const [quantityInput, setQuantityInput] = React.useState(() =>
    toInputQuantity(initialQuantity)
  )

  const imageUrl = batch.imageUrl
  const showImage = Boolean(imageUrl) && failedImageUrl !== imageUrl
  const categoryLabel = getCategoryLabel(batch.category, t)
  const cropName = batch.cropName.trim() || t("batch.details.title")
  const description = batch.description?.trim() || null
  const operatorName = batch.operatorName?.trim() || null
  const farmName = batch.farmName?.trim() || null
  const district = batch.district?.trim() || null
  const imageAlt = `${cropName} — ${t("nav.harvestBatches")}`

  React.useEffect(() => {
    const image = imageRef.current

    if (imageUrl && image?.complete && image.naturalWidth === 0) {
      setFailedImageUrl(imageUrl)
    }
  }, [imageUrl])

  const parsedQuantity = Number(quantityInput)
  const isParsedPositive =
    quantityInput.trim() !== "" &&
    Number.isFinite(parsedQuantity) &&
    parsedQuantity > 0
  const isBelowMin = isParsedPositive && parsedQuantity < minQuantity
  const isAboveMax =
    isParsedPositive && availableKg !== null && parsedQuantity > availableKg
  const isValidQuantity =
    !isSoldOut &&
    !minOrderExceedsAvailable &&
    isParsedPositive &&
    !isBelowMin &&
    !isAboveMax
  const quantity = isValidQuantity ? parsedQuantity : null

  const quantityError = isSoldOut
    ? null
    : minOrderExceedsAvailable
      ? t("batch.quantityInvalidMax", {
          max: formatKg(availableKg, language, kgUnit) ?? notSpecified,
        })
      : !isParsedPositive
        ? quantityInput.trim() === ""
          ? null
          : t("validation.quantityPositive")
        : isBelowMin
          ? t("batch.quantityInvalidMin", {
              min: formatKg(minQuantity, language, kgUnit) ?? notSpecified,
            })
          : isAboveMax
            ? t("batch.quantityInvalidMax", {
                max: formatKg(availableKg, language, kgUnit) ?? notSpecified,
              })
            : null

  const subtotal =
    quantity !== null && pricePerKg !== null
      ? quantity * pricePerKg
      : null
  const totalPrice =
    subtotal !== null ? subtotal + (deliveryCharge ?? 0) : null
  const canPreorder =
    quantity !== null && pricePerKg !== null && !isSoldOut

  const progressPercent =
    totalKg !== null && totalKg > 0 && availableKg !== null
      ? Math.min(100, Math.max(0, (availableKg / totalKg) * 100))
      : 0
  const availableLabel =
    formatKg(availableKg, language, kgUnit) ?? notSpecified
  const totalLabel = formatKg(totalKg, language, kgUnit) ?? notSpecified
  const progressLabel =
    availableKg !== null && totalKg !== null
      ? t("batch.availableOfTotal", {
          available: availableLabel,
          total: totalLabel,
        })
      : t("batch.availableQuantity")

  const formatQuantityWithUnit = (value: number) =>
    `${formatNumber(value, language, 1)} ${kgUnit}`

  function updateQuantityBy(delta: number) {
    if (isSoldOut || minOrderExceedsAvailable) {
      return
    }

    const current = quantity ?? minQuantity
    const upper = availableKg ?? Number.POSITIVE_INFINITY
    const next = Math.min(Math.max(current + delta, minQuantity), upper)

    setQuantityInput(toInputQuantity(next))
  }

  function handleQuantityBlur() {
    if (isSoldOut || minOrderExceedsAvailable) {
      return
    }

    let next = Number(quantityInput)

    if (quantityInput.trim() === "" || !Number.isFinite(next) || next <= 0) {
      next = minQuantity
    }

    const upper = availableKg ?? Number.POSITIVE_INFINITY
    const clamped = Math.min(Math.max(next, minQuantity), upper)

    setQuantityInput(toInputQuantity(clamped))
  }

  async function handlePreorderSubmit() {
    if (orderStep !== "idle" || !quantity || !pricePerKg) {
      return
    }

    if (!deliveryPhone.trim() || !deliveryDistrict.trim() || !deliveryAddress.trim()) {
      setOrderError(t("validation.required"))
      return
    }

    setOrderError(null)

    try {
      setOrderStep("creating")
      const { tranId } = await createOrder({
        batchId: batch.id,
        quantityKg: quantity,
        buyerPhone: deliveryPhone.trim(),
        deliveryDistrict: deliveryDistrict.trim(),
        deliveryAddress: deliveryAddress.trim(),
      })

      setOrderStep("initiating")
      const { GatewayPageURL } = await initiatePayment({ tranId })

      setOrderStep("redirecting")
      window.location.href = GatewayPageURL
    } catch (caughtError) {
      setOrderStep("idle")
      setOrderError(
        caughtError instanceof Error
          ? caughtError.message
          : t("toast.error")
      )
    }
  }

  const decrementDisabled =
    isSoldOut ||
    minOrderExceedsAvailable ||
    (quantity !== null && quantity <= minQuantity)
  const incrementDisabled =
    isSoldOut ||
    minOrderExceedsAvailable ||
    (availableKg !== null && quantity !== null && quantity >= availableKg)

  return (
    <div className="relative isolate min-h-[calc(100svh-6.5rem)] overflow-x-clip bg-background">
      <PublicBatchesBackdrop />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
        <Link
          href="/harvest-batches"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          {t("batch.backToList")}
        </Link>

        <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(21rem,0.85fr)] lg:items-start lg:gap-8">
          <div className="min-w-0 space-y-6">
            <article className="overflow-hidden rounded-[1.75rem] border border-border/80 bg-card shadow-xl shadow-primary/5">
              <div className="group relative aspect-[16/10] w-full overflow-hidden bg-accent/60 sm:aspect-[16/9] lg:aspect-[16/10]">
                {showImage && imageUrl ? (
                  <img
                    ref={imageRef}
                    src={imageUrl}
                    alt={imageAlt}
                    loading="eager"
                    decoding="async"
                    onError={() => setFailedImageUrl(imageUrl)}
                    className="size-full object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.03] motion-reduce:transition-none"
                  />
                ) : (
                  <div
                    aria-hidden="true"
                    className="flex size-full items-center justify-center bg-linear-to-br from-accent via-secondary/70 to-primary/10 text-primary"
                  >
                    <Sprout className="size-16 opacity-70" />
                  </div>
                )}

                {categoryLabel ? (
                  <Badge
                    variant="secondary"
                    className="absolute top-4 left-4 border border-border/70 bg-background/90 text-foreground shadow-sm backdrop-blur-sm"
                  >
                    <Leaf aria-hidden="true" />
                    {categoryLabel}
                  </Badge>
                ) : null}
              </div>

              <div className="p-5 sm:p-7">
                <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">
                  {t("batch.details.title")}
                </p>
                <h1 className="mt-2 text-balance text-3xl leading-[1.08] font-semibold tracking-[-0.035em] text-foreground sm:text-4xl">
                  {cropName}
                </h1>

                <div className="mt-6 rounded-2xl border border-border/70 bg-secondary/40 p-4 sm:p-5">
                  <div className="flex flex-wrap items-end justify-between gap-4">
                    <div>
                      <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                        {t("batch.availableQuantity")}
                      </p>
                      <p className="mt-1 text-2xl font-semibold tracking-tight text-foreground">
                        {availableLabel}
                      </p>
                    </div>

                    <div className="text-left sm:text-right">
                      <p className="text-xs font-medium text-muted-foreground">
                        {t("batch.totalQuantity")}
                      </p>
                      <p className="mt-1 text-sm font-semibold text-foreground">
                        {totalLabel}
                      </p>
                    </div>
                  </div>

                  <Progress
                    value={progressPercent}
                    aria-label={progressLabel}
                    className="mt-4 gap-0 [&_[data-slot=progress-indicator]]:bg-primary [&_[data-slot=progress-track]]:h-2.5 [&_[data-slot=progress-track]]:bg-primary/10"
                  />

                  <p className="mt-2 text-right text-xs font-medium text-muted-foreground tabular-nums">
                    {formatNumber(Math.round(progressPercent), language, 0)}%
                  </p>
                </div>

                <div className="mt-6 border-t border-border/70 pt-6">
                  <h2 className="text-lg font-semibold tracking-[-0.02em] text-foreground">
                    {t("batch.cropDetails")}
                  </h2>

                  <dl className="mt-4 grid gap-3 sm:grid-cols-2">
                    <DetailFact
                      icon={Leaf}
                      label={t("batch.category")}
                      value={categoryLabel ?? notSpecified}
                    />
                    <DetailFact
                      icon={MapPin}
                      label={t("profile.district")}
                      value={district ?? notSpecified}
                    />
                    <DetailFact
                      icon={Warehouse}
                      label={t("batch.farm")}
                      value={farmName ?? notSpecified}
                    />
                    <DetailFact
                      icon={CalendarDays}
                      label={t("harvest.harvestedOn")}
                      value={formatDate(batch.harvestDate, language) ?? notSpecified}
                    />
                  </dl>
                </div>
              </div>
            </article>

            <section className="rounded-[1.5rem] border border-border/80 bg-card p-5 shadow-sm shadow-primary/5 sm:p-6">
              <div className="flex items-center gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Leaf className="size-4" aria-hidden="true" />
                </span>
                <h2 className="text-lg font-semibold tracking-[-0.02em] text-foreground">
                  {t("batch.description")}
                </h2>
              </div>

              <p
                className={cn(
                  "mt-4 text-sm leading-relaxed sm:text-base",
                  description ? "text-foreground/85" : "text-muted-foreground"
                )}
              >
                {description ?? t("batch.noDescription")}
              </p>
            </section>

            <section className="rounded-[1.5rem] border border-border/80 bg-card p-5 shadow-sm shadow-primary/5 sm:p-6">
              <div className="flex items-center gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <UserRound className="size-4" aria-hidden="true" />
                </span>
                <h2 className="text-lg font-semibold tracking-[-0.02em] text-foreground">
                  {t("batch.operatorInfo")}
                </h2>
              </div>

              <div className="mt-4 flex items-start gap-3 rounded-2xl border border-border/70 bg-secondary/35 p-4">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <UserRound className="size-5" aria-hidden="true" />
                </div>

                <div className="min-w-0">
                  <p className="text-xs font-medium text-muted-foreground">
                    {t("batch.operator")}
                  </p>
                  <p className="mt-0.5 break-words text-base font-semibold text-foreground">
                    {operatorName ?? notSpecified}
                  </p>
                  <p className="mt-1 break-words text-sm text-muted-foreground">
                    {t("batch.farm")}: {farmName ?? notSpecified}
                  </p>
                  <p className="mt-0.5 break-words text-sm text-muted-foreground">
                    {t("profile.district")}: {district ?? notSpecified}
                  </p>
                </div>
              </div>
            </section>
          </div>

          <aside className="lg:sticky lg:top-24">
            <section
              aria-labelledby="public-batch-preorder-heading"
              className="rounded-[1.75rem] border border-border/80 bg-card p-5 shadow-xl shadow-primary/10 sm:p-6"
            >
              <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-primary uppercase">
                <ShoppingBasket className="size-4" aria-hidden="true" />
                {t("harvest.preorder")}
              </div>

              <h2
                id="public-batch-preorder-heading"
                className="mt-2 text-xl font-semibold tracking-[-0.02em] text-foreground"
              >
                {t("batch.preorderTitle")}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                {t("batch.preorderSubtitle")}
              </p>

              <div className="mt-5 flex items-end justify-between gap-4 border-y border-border/70 py-4">
                <div>
                  <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                    {t("batch.pricePerKg")}
                  </p>
                  <p className="mt-1 text-3xl font-semibold tracking-tight text-foreground">
                    {formatPrice(pricePerKg, language) ?? notSpecified}
                    {pricePerKg !== null ? (
                      <span className="ml-1 text-sm font-normal text-muted-foreground">
                        / {kgUnit}
                      </span>
                    ) : null}
                  </p>
                </div>

                {availableKg !== null ? (
                  <Badge
                    variant="secondary"
                    className={cn(
                      "border shadow-sm",
                      isSoldOut
                        ? "border-destructive/20 bg-destructive/10 text-destructive"
                        : "border-primary/15 bg-primary/10 text-primary"
                    )}
                  >
                    {isSoldOut ? t("batch.soldOut") : t("batch.available")}
                  </Badge>
                ) : null}
              </div>

              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-muted-foreground">
                    {t("batch.minOrder")}
                  </dt>
                  <dd className="text-right font-medium text-foreground">
                    {minOrderKg !== null
                      ? formatQuantityWithUnit(minOrderKg)
                      : notSpecified}
                  </dd>
                </div>

                <div className="flex items-start justify-between gap-4">
                  <dt className="text-muted-foreground">
                    {t("batch.deliveryCharge")}
                  </dt>
                  <dd className="text-right font-medium text-foreground">
                    {formatPrice(deliveryCharge, language) ?? notSpecified}
                  </dd>
                </div>
              </dl>

              <div className="mt-5 space-y-2">
                <div className="flex items-center justify-between gap-3">
                  <Label htmlFor={quantityId}>{t("batch.quantity")}</Label>
                  {availableKg !== null && !isSoldOut ? (
                    <span className="text-xs text-muted-foreground">
                      {t("batch.availableUpTo", {
                        max:
                          formatKg(availableKg, language, kgUnit) ??
                          notSpecified,
                      })}
                    </span>
                  ) : null}
                </div>

                <div className="flex items-center gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="icon-lg"
                    onClick={() => updateQuantityBy(-1)}
                    disabled={decrementDisabled}
                    aria-label={t("batch.decreaseQuantity")}
                    className="size-11 shrink-0 rounded-xl"
                  >
                    <Minus aria-hidden="true" />
                  </Button>

                  <Input
                    id={quantityId}
                    type="number"
                    inputMode="decimal"
                    min={isSoldOut ? 0 : minQuantity}
                    max={availableKg ?? undefined}
                    step="1"
                    value={quantityInput}
                    onChange={(event) => {
                      setQuantityInput(event.target.value)
                    }}
                    onBlur={handleQuantityBlur}
                    disabled={isSoldOut || minOrderExceedsAvailable}
                    aria-invalid={Boolean(quantityError)}
                    aria-describedby={
                      quantityError ? quantityErrorId : undefined
                    }
                    className="h-11 flex-1 rounded-xl text-center text-base font-semibold tabular-nums [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                  />

                  <Button
                    type="button"
                    variant="outline"
                    size="icon-lg"
                    onClick={() => updateQuantityBy(1)}
                    disabled={incrementDisabled}
                    aria-label={t("batch.increaseQuantity")}
                    className="size-11 shrink-0 rounded-xl"
                  >
                    <Plus aria-hidden="true" />
                  </Button>
                </div>

                {minOrderKg !== null && !isSoldOut ? (
                  <p className="text-xs text-muted-foreground">
                    {t("batch.minOrderHelp", {
                      min: formatQuantityWithUnit(minOrderKg),
                    })}
                  </p>
                ) : null}

                {quantityError ? (
                  <p
                    id={quantityErrorId}
                    role="alert"
                    className="text-xs font-medium text-destructive"
                  >
                    {quantityError}
                  </p>
                ) : null}
              </div>

              <div className="mt-5 rounded-2xl border border-border/70 bg-secondary/40 p-4">
                <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                  {t("batch.orderSummary")}
                </p>

                <dl className="mt-3 space-y-2.5 text-sm">
                  <div className="flex items-center justify-between gap-3">
                    <dt className="text-muted-foreground">
                      {t("batch.subtotal")}
                    </dt>
                    <dd className="font-medium text-foreground tabular-nums">
                      {formatPrice(subtotal, language) ?? "—"}
                    </dd>
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <dt className="text-muted-foreground">
                      {t("batch.deliveryCharge")}
                    </dt>
                    <dd className="font-medium text-foreground tabular-nums">
                      {formatPrice(deliveryCharge, language) ?? notSpecified}
                    </dd>
                  </div>

                  <div className="flex items-center justify-between gap-3 border-t border-border/70 pt-2.5">
                    <dt className="font-semibold text-foreground">
                      {deliveryCharge !== null
                        ? t("batch.total")
                        : t("batch.estimatedTotal")}
                    </dt>
                    <dd
                      aria-live="polite"
                      className="text-base font-semibold text-primary tabular-nums"
                    >
                      {formatPrice(totalPrice, language) ?? "—"}
                    </dd>
                  </div>
                </dl>

                {deliveryCharge === null ? (
                  <p className="mt-2 text-xs text-muted-foreground">
                    {t("batch.deliveryLater")}
                  </p>
                ) : null}
              </div>

              <div className="mt-5 rounded-2xl border border-border/70 bg-secondary/40 p-4">
                <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                  {t("batch.deliveryDetails")}
                </p>

                <div className="mt-3 space-y-3">
                  <div>
                    <Label htmlFor="delivery-phone">{t("batch.phone")}</Label>
                    <Input
                      id="delivery-phone"
                      type="tel"
                      placeholder={t("forms.placeholders.phone")}
                      value={deliveryPhone}
                      onChange={(event) => setDeliveryPhone(event.target.value)}
                      disabled={orderStep !== "idle"}
                      aria-invalid={Boolean(orderStep === "idle" && !deliveryPhone.trim())}
                      className="h-10 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none transition-colors focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/50 disabled:bg-input/50 dark:bg-input/30"
                    />
                  </div>

                  <div>
                    <Label htmlFor="delivery-district">{t("profile.district")}</Label>
                    <Input
                      id="delivery-district"
                      type="text"
                      placeholder={t("forms.placeholders.address")}
                      value={deliveryDistrict}
                      onChange={(event) => setDeliveryDistrict(event.target.value)}
                      disabled={orderStep !== "idle"}
                      aria-invalid={Boolean(orderStep === "idle" && !deliveryDistrict.trim())}
                      className="h-10 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none transition-colors focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/50 disabled:bg-input/50 dark:bg-input/30"
                    />
                  </div>

                  <div>
                    <Label htmlFor="delivery-address">{t("profile.address")}</Label>
                    <Input
                      id="delivery-address"
                      type="text"
                      placeholder={t("forms.placeholders.address")}
                      value={deliveryAddress}
                      onChange={(event) => setDeliveryAddress(event.target.value)}
                      disabled={orderStep !== "idle"}
                      aria-invalid={Boolean(orderStep === "idle" && !deliveryAddress.trim())}
                      className="h-10 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none transition-colors focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/50 disabled:bg-input/50 dark:bg-input/30"
                    />
                  </div>
                </div>
              </div>

              <Button
                type="button"
                onClick={handlePreorderSubmit}
                disabled={!canPreorder || orderStep !== "idle"}
                className="mt-5 h-12 w-full rounded-full text-sm font-semibold shadow-sm shadow-primary/20"
              >
                {orderStep === "creating" ? (
                  <>
                    <Spinner className="size-4" aria-hidden="true" />
                    {t("batch.orderCreating")}
                  </>
                ) : orderStep === "initiating" ? (
                  <>
                    <Spinner className="size-4" aria-hidden="true" />
                    {t("batch.paymentInitiating")}
                  </>
                ) : orderStep === "redirecting" ? (
                  <>
                    <Spinner className="size-4" aria-hidden="true" />
                    {t("batch.paymentRedirecting")}
                  </>
                ) : (
                  <>
                    <ShoppingBasket aria-hidden="true" />
                    {isSoldOut ? t("batch.soldOut") : t("harvest.preorder")}
                  </>
                )}
              </Button>

              {orderError ? (
                <p
                  role="status"
                  className="mt-3 rounded-xl border border-destructive/20 bg-destructive/5 px-3.5 py-2.5 text-center text-xs leading-relaxed text-destructive"
                >
                  {orderError}
                </p>
              ) : null}
            </section>
          </aside>
        </div>
      </div>
    </div>
  )
}

export { PublicBatchDetail }
export type { PublicBatchDetailData }
