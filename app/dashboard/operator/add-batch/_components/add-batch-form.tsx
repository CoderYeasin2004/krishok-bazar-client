"use client"

import { useMemo, useState, type FormEvent } from "react"
import {
  Info,
  Leaf,
  Loader2,
  MapPin,
  Package,
  RotateCcw,
  Save,
  Sprout,
  TriangleAlert,
  UserRound,
  Wallet,
  Weight,
} from "lucide-react"

import { useTranslation } from "@/components/language-provider"
import { Button } from "@/components/ui/button"
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox"
import { cn } from "@/lib/utils"
import { BANGLADESH_DISTRICTS } from "@/lib/data/bangladesh-districts"
import type {
  AddBatchFormData,
  AddBatchFormProps,
} from "@/lib/types/operator-add-batch"

const MIN_ORDER_KG = "10"

const initialForm: AddBatchFormData = {
  cropId: "",
  district: "",
  harvestDate: "",
  totalKg: "",
  pricePerKg: "",
  minOrderKg: "",
  deliveryCharge: "",
}

type FormSectionProps = {
  title: string
  description: string
  icon: React.ElementType
  children: React.ReactNode
}

function FormSection({
  title,
  description,
  icon: Icon,
  children,
}: FormSectionProps) {
  return (
    <section className="rounded-2xl border bg-card p-5 shadow-sm sm:p-6">
      <div className="mb-6 flex items-start gap-3">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <Icon className="size-5" />
        </div>

        <div>
          <h2 className="font-semibold">{title}</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {description}
          </p>
        </div>
      </div>

      <div className="space-y-5">{children}</div>
    </section>
  )
}

type FieldProps = {
  label: string
  required?: boolean
  hint?: string
  children: React.ReactNode
}

function Field({ label, required, hint, children }: FieldProps) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium">
        {label}
        {required && <span className="ml-1 text-destructive">*</span>}
      </label>

      {children}

      {hint && (
        <p className="text-xs text-muted-foreground">{hint}</p>
      )}
    </div>
  )
}

const inputClass =
  "h-11 w-full rounded-lg border border-input bg-background px-3 text-sm outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/15 disabled:cursor-not-allowed disabled:opacity-60"

export function AddBatchForm({
  crops = [],
  isLoadingCrops = false,
  cropsError = null,
  onRetryCrops,
  onSubmit,
}: AddBatchFormProps) {
  const { t, language } = useTranslation()
  const [form, setForm] = useState<AddBatchFormData>(initialForm)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)

  const selectedCrop = useMemo(
    () => crops.find((crop) => crop.id === form.cropId) ?? null,
    [crops, form.cropId]
  )

  const updateField = (
    field: keyof AddBatchFormData,
    value: string,
  ) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }))
    setSubmitError(null)
  }

  const handleReset = () => {
    if (isSubmitting) {
      return
    }

    setForm(initialForm)
    setSubmitError(null)
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (isSubmitting) {
      return
    }

    if (!form.cropId.trim()) {
      setSubmitError("Please select a crop.")
      return
    }

    if (!form.district.trim()) {
      setSubmitError("Please enter your district.")
      return
    }

    const totalKg = Number(form.totalKg)
    const pricePerKg = Number(form.pricePerKg)
    const deliveryCharge = Number(form.deliveryCharge)
    const minOrderKg = Number(form.minOrderKg)

    if (!Number.isFinite(totalKg) || totalKg < 10) {
      setSubmitError("Total quantity must be at least 10 KG.")
      return
    }

    if (!Number.isFinite(pricePerKg) || pricePerKg <= 0) {
      setSubmitError("Price per kg must be a positive number.")
      return
    }

    if (!Number.isFinite(minOrderKg) || minOrderKg <= 0) {
      setSubmitError("Minimum order must be a positive number.")
      return
    }

    if (
      !Number.isFinite(deliveryCharge) ||
      deliveryCharge < 0
    ) {
      setSubmitError("Delivery charge cannot be negative.")
      return
    }

    if (!form.harvestDate.trim()) {
      setSubmitError("Please enter a harvest date.")
      return
    }

    setIsSubmitting(true)
    setSubmitError(null)

    try {
      if (!onSubmit) {
        throw new Error("Batch creation is not available right now.")
      }

      await onSubmit({
        ...form,
      })

      setForm(initialForm)
    } catch (caughtError) {
      setSubmitError(
        caughtError instanceof Error
          ? caughtError.message
          : "Unable to create batch."
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  const isSubmitDisabled =
    isSubmitting ||
    isLoadingCrops ||
    crops.length === 0 ||
    !form.cropId

  return (
    <div className="mx-auto w-full max-w-5xl space-y-7 pb-10">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm text-muted-foreground">
            <Sprout className="size-4 text-primary" />
            <span>Operator Dashboard</span>
            <span>/</span>
            <span className="text-foreground">Add Batch</span>
          </div>

          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Add New Batch
          </h1>

          <p className="mt-2 text-sm text-muted-foreground">
            Add your crop details and make it available for buyers.
          </p>
        </div>

        <Button
          type="button"
          variant="outline"
          onClick={handleReset}
          disabled={isSubmitting}
          className="w-fit gap-2"
        >
          <RotateCcw className="size-4" />
          Reset Form
        </Button>
      </div>

      {/* Information Notice */}
      <div className="flex gap-3 rounded-xl border border-primary/20 bg-primary/5 p-4">
        <Info className="mt-0.5 size-5 shrink-0 text-primary" />

        <div>
          <p className="text-sm font-medium">Before adding a batch</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Provide accurate crop, location, quantity, pricing and harvest
            information so buyers can make informed decisions.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Crop Information */}
        <FormSection
          title="Crop Information"
          description="Choose the crop you want to sell from the active catalog."
          icon={Leaf}
        >
          <Field
            label="Crop"
            required
            hint="Only active crops from the catalog can be selected."
          >
            <select
              required
              value={form.cropId}
              disabled={isSubmitting || isLoadingCrops || crops.length === 0}
              onChange={(event) => updateField("cropId", event.target.value)}
              className={cn(
                inputClass,
                !form.cropId && "text-muted-foreground"
              )}
            >
              <option value="">
                {isLoadingCrops
                  ? "Loading crops..."
                  : crops.length === 0
                    ? "No active crops available"
                    : "Select a crop"}
              </option>

              {crops.map((crop) => (
                <option key={crop.id} value={crop.id}>
                  {crop.name} ({crop.category})
                </option>
              ))}
            </select>
          </Field>

          {cropsError && (
            <div
              role="alert"
              className="flex flex-col gap-3 rounded-xl border border-destructive/20 bg-destructive/5 p-4 text-sm text-destructive sm:flex-row sm:items-center sm:justify-between"
            >
              <span className="flex items-start gap-2">
                <TriangleAlert className="mt-0.5 size-4 shrink-0" />
                {cropsError}
              </span>

              {onRetryCrops && (
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={onRetryCrops}
                  disabled={isLoadingCrops}
                  className="w-fit"
                >
                  Retry
                </Button>
              )}
            </div>
          )}

          {!isLoadingCrops && !cropsError && crops.length === 0 && (
            <p className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-4 text-sm text-amber-700 dark:text-amber-400">
              No active crops are available right now. Ask an admin to add
              or activate crops before creating a batch.
            </p>
          )}

          {selectedCrop && (
            <div className="flex flex-col gap-4 rounded-xl border bg-muted/30 p-4 sm:flex-row sm:items-center">
              <div className="flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-primary/10">
                {selectedCrop.imageUrl ? (
                  <img
                    src={selectedCrop.imageUrl}
                    alt={selectedCrop.name}
                    className="size-full object-cover"
                    onError={(event) => {
                      event.currentTarget.style.display = "none"
                    }}
                  />
                ) : (
                  <Leaf className="size-7 text-primary" />
                )}
              </div>

              <div className="min-w-0">
                <p className="font-medium">{selectedCrop.name}</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {selectedCrop.category}
                  {selectedCrop.season ? ` · ${selectedCrop.season}` : ""}
                </p>
                {selectedCrop.description && (
                  <p className="mt-2 text-sm text-muted-foreground">
                    {selectedCrop.description}
                  </p>
                )}
              </div>
            </div>
          )}
        </FormSection>

        {/* Location & Harvest */}
        <FormSection
          title="Location & Harvest"
          description="Provide your batch location and expected harvest date."
          icon={MapPin}
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label={t("auth.district")} required>
              <Combobox
                value={form.district}
                onValueChange={(value) =>
                  updateField("district", value ?? "")
                }
                onInputValueChange={(value) =>
                  updateField("district", value)
                }
              >
                <ComboboxInput
                  required
                  disabled={isSubmitting}
                  placeholder={t("form.district.placeholder")}
                  showTrigger
                  className={inputClass}
                />
                <ComboboxContent>
                  <ComboboxList>
                    {BANGLADESH_DISTRICTS.map((district) => (
                      <ComboboxItem
                        key={district.value}
                        value={district.value}
                      >
                        {language === "bn"
                          ? district.labelBn
                          : district.labelEn}
                      </ComboboxItem>
                    ))}
                  </ComboboxList>
                  <ComboboxEmpty>{t("form.district.empty")}</ComboboxEmpty>
                </ComboboxContent>
              </Combobox>
            </Field>

            <Field label="Expected Harvest Date" required>
              <input
                required
                type="date"
                min={new Date().toLocaleDateString("en-CA")}
                value={form.harvestDate}
                disabled={isSubmitting}
                onChange={(event) =>
                  updateField("harvestDate", event.target.value)
                }
                className={inputClass}
              />
            </Field>
          </div>
        </FormSection>

        {/* Quantity & Pricing */}
        <FormSection
          title="Quantity & Pricing"
          description="Set the available quantity, minimum order and selling price."
          icon={Wallet}
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <Field
              label="Total Quantity (KG)"
              required
              hint="You must provide at least 10 KG."
            >
              <div className="relative">
                <Weight className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  required
                  type="number"
                  min="10"
                  step="any"
                  value={form.totalKg}
                  disabled={isSubmitting}
                  onChange={(event) =>
                    updateField("totalKg", event.target.value)
                  }
                  placeholder="e.g. 500"
                  className={cn(inputClass, "pl-10 pr-12")}
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
                  KG
                </span>
              </div>
            </Field>

            <Field label="Price Per KG (৳)" required>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
                  ৳
                </span>
                <input
                  required
                  type="number"
                  min="1"
                  step="any"
                  value={form.pricePerKg}
                  disabled={isSubmitting}
                  onChange={(event) =>
                    updateField("pricePerKg", event.target.value)
                  }
                  placeholder="e.g. 45"
                  className={cn(inputClass, "pl-8")}
                />
              </div>
            </Field>

            <Field
              label="Minimum Order (KG)"
              required
              hint="Enter the minimum quantity a buyer must order."
            >
              <div className="relative">
                <input
                  required
                  type="number"
                  min="1"
                  step="any"
                  value={form.minOrderKg}
                  disabled={isSubmitting}
                  onChange={(event) =>
                    updateField("minOrderKg", event.target.value)
                  }
                  placeholder="e.g. 10"
                  className={cn(inputClass, "pr-12")}
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
                  KG
                </span>
              </div>
            </Field>

            <Field
              label="Delivery Charge (৳)"
              required
              hint="Enter 0 if delivery is free."
            >
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
                  ৳
                </span>
                <input
                  required
                  type="number"
                  min="0"
                  step="any"
                  value={form.deliveryCharge}
                  disabled={isSubmitting}
                  onChange={(event) =>
                    updateField("deliveryCharge", event.target.value)
                  }
                  placeholder="e.g. 60"
                  className={cn(inputClass, "pl-8")}
                />
              </div>
            </Field>
          </div>
        </FormSection>

        {/* Operator Information */}
        <FormSection
          title="Operator Information"
          description="Your account information will be associated with this batch."
          icon={UserRound}
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border bg-muted/40 p-4">
              <div className="mb-2 flex items-center gap-2 text-sm text-muted-foreground">
                <UserRound className="size-4" />
                Operator Name
              </div>
              <p className="text-sm font-medium">Loaded from your account</p>
            </div>

            <div className="rounded-xl border bg-muted/40 p-4">
              <div className="mb-2 flex items-center gap-2 text-sm text-muted-foreground">
                <Package className="size-4" />
                Account Status
              </div>
              <p className="text-sm font-medium">
                Only verified operators can create batches
              </p>
            </div>
          </div>
        </FormSection>

        {submitError && (
          <div
            role="alert"
            className="rounded-xl border border-destructive/20 bg-destructive/5 px-4 py-3 text-sm text-destructive"
          >
            {submitError}
          </div>
        )}

        {/* Form Actions */}
        <div className="flex flex-col-reverse gap-3 border-t pt-5 sm:flex-row sm:justify-end">
          <Button
            type="button"
            variant="outline"
            onClick={handleReset}
            disabled={isSubmitting}
            className="gap-2"
          >
            <RotateCcw className="size-4" />
            Reset
          </Button>

          <Button type="submit" disabled={isSubmitDisabled} className="gap-2">
            {isSubmitting ? (
              <Loader2 className="size-4 animate-spin" />
            ) : (
              <Save className="size-4" />
            )}
            {isSubmitting ? "Saving..." : "Save Batch"}
          </Button>
        </div>
      </form>
    </div>
  )
}