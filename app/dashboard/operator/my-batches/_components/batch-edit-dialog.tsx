"use client"

import * as React from "react"
import { Leaf, Loader2, Pencil, Save, TriangleAlert } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import type { BatchFormValues } from "@/lib/types/operator-add-batch"
import type {
  BatchEditDialogProps,
  OperatorBatch,
} from "@/lib/types/operator-my-batches"

const MIN_ORDER_KG = "10"

const inputClass =
  "h-11 w-full rounded-lg border border-input bg-background px-3 text-sm outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/15 disabled:cursor-not-allowed disabled:opacity-60"

function toDateInputValue(value: string | null) {
  if (!value) {
    return ""
  }

  const date = new Date(value)

  if (Number.isNaN(date.getTime())) {
    return ""
  }

  return date.toISOString().slice(0, 10)
}

function getInitialValues(batch: OperatorBatch | null): BatchFormValues {
  if (!batch) {
    return {
      cropId: "",
      district: "",
      harvestDate: "",
      totalKg: "",
      pricePerKg: "",
      minOrderKg: MIN_ORDER_KG,
      deliveryCharge: "",
    }
  }

  return {
    cropId: batch.cropId,
    district: batch.district ?? "",
    harvestDate: toDateInputValue(batch.harvestDate),
    totalKg: String(batch.totalKg),
    pricePerKg: String(batch.pricePerKg),
    minOrderKg: batch.minOrderKg != null ? String(batch.minOrderKg) : "",
    deliveryCharge: String(batch.deliveryCharge ?? 0),
  }
}

function BatchEditDialog({
  open,
  batch,
  crops,
  isLoadingCrops = false,
  cropsError = null,
  onRetryCrops,
  onOpenChange,
  onSubmit,
}: BatchEditDialogProps) {
  const idPrefix = React.useId()

  const [values, setValues] = React.useState<BatchFormValues>(() =>
    getInitialValues(batch)
  )
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)

  React.useEffect(() => {
    if (!open) {
      return
    }

    const id = window.setTimeout(() => {
      setValues(getInitialValues(batch))
      setError(null)
      setIsSubmitting(false)
    }, 0)

    return () => window.clearTimeout(id)
  }, [open, batch])

  const cropOptions = React.useMemo(() => {
    if (!batch?.cropId) {
      return crops
    }

    if (crops.some((crop) => crop.id === batch.cropId)) {
      return crops
    }

    return [
      {
        id: batch.cropId,
        name: batch.cropName || "Current crop",
        category: batch.category,
        imageUrl: null,
        season: "",
        description: null,
      },
      ...crops,
    ]
  }, [batch, crops])

  function updateField(field: keyof BatchFormValues, value: string) {
    setValues((current) => ({ ...current, [field]: value }))
    setError(null)
  }

  function handleOpenChange(nextOpen: boolean) {
    if (isSubmitting && !nextOpen) {
      return
    }

    onOpenChange(nextOpen)
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!batch || isSubmitting) {
      return
    }

    if (!values.cropId.trim()) {
      setError("Please select a crop.")
      return
    }

    if (!values.district.trim()) {
      setError("Please enter your district.")
      return
    }

    const totalKg = Number(values.totalKg)

    if (!Number.isFinite(totalKg) || totalKg < 10) {
      setError("Total quantity must be at least 10 KG.")
      return
    }

    const pricePerKg = Number(values.pricePerKg)

    if (!Number.isFinite(pricePerKg) || pricePerKg <= 0) {
      setError("Price per kg must be a positive number.")
      return
    }

    const minOrderKg = Number(values.minOrderKg)

    if (!Number.isFinite(minOrderKg) || minOrderKg <= 0) {
      setError("Minimum order must be a positive number.")
      return
    }

    const deliveryCharge = Number(values.deliveryCharge)

    if (!Number.isFinite(deliveryCharge) || deliveryCharge < 0) {
      setError("Delivery charge cannot be negative.")
      return
    }

    if (
      !values.harvestDate.trim() ||
      Number.isNaN(new Date(values.harvestDate).getTime())
    ) {
      setError("Please enter a valid harvest date.")
      return
    }

    setIsSubmitting(true)
    setError(null)

    try {
      await onSubmit(batch, {
        ...values,
      })

      onOpenChange(false)
    } catch (caughtError) {
      setError(
        caughtError instanceof Error
          ? caughtError.message
          : "Unable to update batch."
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="gap-0 rounded-2xl p-0 sm:max-w-lg max-h-[90dvh] flex flex-col overflow-hidden">
        <form onSubmit={handleSubmit} noValidate className="flex min-h-0 flex-1 flex-col">
          <DialogHeader className="gap-1.5 border-b p-5 pr-12 sm:p-6 sm:pr-12">
            <DialogTitle className="flex items-center gap-2 text-base font-semibold">
              <span className="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary ring-1 ring-primary/10">
                <Pencil className="size-4" aria-hidden="true" />
              </span>
              Edit Batch
            </DialogTitle>
            <DialogDescription>
              Update the crop, location, quantity, pricing or harvest date for
              this open batch.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-5 overflow-y-auto p-5 sm:p-6 min-h-0 flex-1">
            {batch && (
              <div className="flex items-center gap-3 rounded-xl border bg-muted/30 p-3">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Leaf className="size-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">
                    {batch.cropName || "Batch"}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {batch.category || "Crop batch"}
                  </p>
                </div>
              </div>
            )}

            <div className="space-y-2">
              <label
                htmlFor={`${idPrefix}-crop`}
                className="text-sm font-medium"
              >
                Crop <span className="text-destructive">*</span>
              </label>
              <select
                id={`${idPrefix}-crop`}
                required
                value={values.cropId}
                disabled={isSubmitting || isLoadingCrops}
                onChange={(event) =>
                  updateField("cropId", event.target.value)
                }
                className={inputClass}
              >
                <option value="">
                  {isLoadingCrops ? "Loading crops..." : "Select a crop"}
                </option>
                {cropOptions.map((crop) => (
                  <option key={crop.id} value={crop.id}>
                    {crop.name}
                    {crop.category ? ` (${crop.category})` : ""}
                  </option>
                ))}
              </select>
            </div>

            {cropsError && (
              <div
                role="alert"
                className="flex flex-col gap-3 rounded-xl border border-destructive/20 bg-destructive/5 p-3 text-sm text-destructive sm:flex-row sm:items-center sm:justify-between"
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

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <label
                  htmlFor={`${idPrefix}-district`}
                  className="text-sm font-medium"
                >
                  District <span className="text-destructive">*</span>
                </label>
                <input
                  id={`${idPrefix}-district`}
                  required
                  type="text"
                  value={values.district}
                  disabled={isSubmitting}
                  onChange={(event) =>
                    updateField("district", event.target.value)
                  }
                  placeholder="e.g. Narayanganj"
                  className={inputClass}
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor={`${idPrefix}-totalKg`}
                  className="text-sm font-medium"
                >
                  Total Quantity (KG){" "}
                  <span className="text-destructive">*</span>
                </label>
                <input
                  id={`${idPrefix}-totalKg`}
                  required
                  type="number"
                  min="10"
                  step="any"
                  value={values.totalKg}
                  disabled={isSubmitting}
                  onChange={(event) =>
                    updateField("totalKg", event.target.value)
                  }
                  className={inputClass}
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor={`${idPrefix}-pricePerKg`}
                  className="text-sm font-medium"
                >
                  Price Per KG (৳){" "}
                  <span className="text-destructive">*</span>
                </label>
                <input
                  id={`${idPrefix}-pricePerKg`}
                  required
                  type="number"
                  min="1"
                  step="any"
                  value={values.pricePerKg}
                  disabled={isSubmitting}
                  onChange={(event) =>
                    updateField("pricePerKg", event.target.value)
                  }
                  className={inputClass}
                />
              </div>

            <div className="space-y-2">
              <label
                htmlFor={`${idPrefix}-minOrderKg`}
                className="text-sm font-medium"
              >
                Minimum Order (KG)
              </label>
              <input
                id={`${idPrefix}-minOrderKg`}
                required
                type="number"
                min="1"
                step="any"
                value={values.minOrderKg}
                disabled={isSubmitting}
                onChange={(event) =>
                  updateField("minOrderKg", event.target.value)
                }
                className={inputClass}
              />
            </div>

              <div className="space-y-2 sm:col-span-2">
                <label
                  htmlFor={`${idPrefix}-deliveryCharge`}
                  className="text-sm font-medium"
                >
                  Delivery Charge (৳){" "}
                  <span className="text-destructive">*</span>
                </label>
                <input
                  id={`${idPrefix}-deliveryCharge`}
                  required
                  type="number"
                  min="0"
                  step="any"
                  value={values.deliveryCharge}
                  disabled={isSubmitting}
                  onChange={(event) =>
                    updateField("deliveryCharge", event.target.value)
                  }
                  placeholder="Enter 0 for free delivery"
                  className={inputClass}
                />
                <p className="text-xs text-muted-foreground">
                  Enter 0 if delivery is free.
                </p>
              </div>
            </div>

            <div className="space-y-2">
              <label
                htmlFor={`${idPrefix}-harvestDate`}
                className="text-sm font-medium"
              >
                Expected Harvest Date{" "}
                <span className="text-destructive">*</span>
              </label>
              <input
                id={`${idPrefix}-harvestDate`}
                required
                type="date"
                value={values.harvestDate}
                disabled={isSubmitting}
                onChange={(event) =>
                  updateField("harvestDate", event.target.value)
                }
                className={inputClass}
              />
            </div>

            {error && (
              <p
                role="alert"
                className="rounded-xl border border-destructive/20 bg-destructive/5 px-3 py-2 text-sm text-destructive"
              >
                {error}
              </p>
            )}
          </div>

          <div className="flex shrink-0 flex-col-reverse gap-2 border-t bg-muted/50 p-4 sm:flex-row sm:justify-end sm:p-5">
            <Button
              type="button"
              variant="outline"
              onClick={() => handleOpenChange(false)}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting || !batch}
              className="gap-2"
            >
              {isSubmitting ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                <Save className="size-4" />
              )}
              {isSubmitting ? "Saving..." : "Save Changes"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}

export { BatchEditDialog }