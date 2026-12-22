"use client"

import * as React from "react"
import { Loader2, Save, Sprout } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import { Textarea } from "@/components/ui/textarea"
import type {
  AdminCrop,
  CropCategory,
  CropFormBodyProps,
  CropFormDialogProps,
  CropFormMode,
  CropFormValues,
  CropSeason,
} from "@/lib/types/admin-crops"

import { cropCategoryOptions, cropSeasonOptions } from "./crop-options"

const emptyCropFormValues: CropFormValues = {
  name: "",
  category: "vegetable",
  imageUrl: "",
  season: "winter",
  description: "",
}

const formFieldClassName =
  "h-10 rounded-xl border-border/70 bg-background text-sm shadow-xs"

function isValidImageUrl(value: string) {
  try {
    const url = new URL(value)
    return url.protocol === "http:" || url.protocol === "https:"
  } catch {
    return false
  }
}

function getInitialValues(
  mode: CropFormMode,
  crop: AdminCrop | null
): CropFormValues {
  if (mode === "edit" && crop) {
    return {
      name: crop.name,
      category: crop.category,
      imageUrl: crop.imageUrl ?? "",
      season: crop.season,
      description: crop.description ?? "",
    }
  }

  return emptyCropFormValues
}

function CropFormBody({
  mode,
  crop,
  onClose,
  isSubmitting = false,
  error = null,
  onSubmit,
}: CropFormBodyProps) {
  const idPrefix = React.useId()
  const [values, setValues] = React.useState<CropFormValues>(() =>
    getInitialValues(mode, crop)
  )
  const [validationError, setValidationError] = React.useState<string | null>(
    null
  )

  function updateField<K extends keyof CropFormValues>(
    field: K,
    value: CropFormValues[K]
  ) {
    setValues((current) => ({ ...current, [field]: value }))
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const name = values.name.trim()
    const imageUrl = values.imageUrl.trim()
    const description = values.description.trim()

    if (!name) {
      setValidationError("Crop name is required.")
      return
    }

    if (!imageUrl) {
      setValidationError("Image URL is required.")
      return
    }

    if (!isValidImageUrl(imageUrl)) {
      setValidationError(
        "Enter a valid image URL starting with http:// or https://."
      )
      return
    }

    if (!description) {
      setValidationError("Description is required.")
      return
    }

    setValidationError(null)
    onSubmit({
      name,
      category: values.category,
      imageUrl,
      season: values.season,
      description,
    })
  }

  const isEdit = mode === "edit"
  const displayError = validationError ?? error

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
      <DialogHeader className="gap-1.5 pr-8">
        <DialogTitle className="flex items-center gap-2 text-base font-semibold">
          <span className="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary ring-1 ring-primary/10">
            <Sprout className="size-4" aria-hidden="true" />
          </span>
          {isEdit ? "Edit Crop" : "Add Crop"}
        </DialogTitle>
        <DialogDescription>
          {isEdit
            ? "Update the crop details shown across Krishok Bazar."
            : "Add a new crop to the Krishok Bazar catalog."}
        </DialogDescription>
      </DialogHeader>

      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor={`${idPrefix}-name`}>Name</Label>
          <Input
            id={`${idPrefix}-name`}
            value={values.name}
            onChange={(event) => updateField("name", event.target.value)}
            placeholder="e.g. Winter Tomato"
            disabled={isSubmitting}
            required
            aria-invalid={Boolean(validationError) || undefined}
            className={formFieldClassName}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor={`${idPrefix}-category`}>Category</Label>
            <NativeSelect
              id={`${idPrefix}-category`}
              value={values.category}
              onChange={(event) =>
                updateField("category", event.target.value as CropCategory)
              }
              disabled={isSubmitting}
              className="w-full [&_select]:h-10 [&_select]:rounded-xl [&_select]:border-border/70 [&_select]:bg-background [&_select]:text-sm"
            >
              {cropCategoryOptions.map((option) => (
                <NativeSelectOption key={option.value} value={option.value}>
                  {option.label}
                </NativeSelectOption>
              ))}
            </NativeSelect>
          </div>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor={`${idPrefix}-season`}>Season</Label>
            <NativeSelect
              id={`${idPrefix}-season`}
              value={values.season}
              onChange={(event) =>
                updateField("season", event.target.value as CropSeason)
              }
              disabled={isSubmitting}
              className="w-full [&_select]:h-10 [&_select]:rounded-xl [&_select]:border-border/70 [&_select]:bg-background [&_select]:text-sm"
            >
              {cropSeasonOptions.map((option) => (
                <NativeSelectOption key={option.value} value={option.value}>
                  {option.label}
                </NativeSelectOption>
              ))}
            </NativeSelect>
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor={`${idPrefix}-image`}>Image URL</Label>
          <Input
            id={`${idPrefix}-image`}
            type="url"
            value={values.imageUrl}
            onChange={(event) => updateField("imageUrl", event.target.value)}
            placeholder="https://example.com/crop.jpg"
            disabled={isSubmitting}
            required
            className={formFieldClassName}
          />
          <p className="text-xs text-muted-foreground">
            Use a direct link to a square crop photo.
          </p>
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor={`${idPrefix}-description`}>Description</Label>
          <Textarea
            id={`${idPrefix}-description`}
            value={values.description}
            onChange={(event) => updateField("description", event.target.value)}
            placeholder="Short description of the crop, taste or growing region."
            disabled={isSubmitting}
            required
            rows={3}
            className="min-h-24 rounded-xl border-border/70 bg-background text-sm shadow-xs"
          />
        </div>
      </div>

      {displayError ? (
        <p
          role="alert"
          className="rounded-xl border border-destructive/20 bg-destructive/5 px-3 py-2 text-sm text-destructive"
        >
          {displayError}
        </p>
      ) : null}

      <DialogFooter className="sm:justify-end">
        <Button
          type="button"
          variant="outline"
          onClick={onClose}
          disabled={isSubmitting}
          className="rounded-lg border-border/70"
        >
          Cancel
        </Button>
        <Button
          type="submit"
          disabled={isSubmitting}
          className="rounded-lg shadow-sm shadow-primary/25"
        >
          {isSubmitting ? (
            <Loader2 className="animate-spin" aria-hidden="true" />
          ) : (
            <Save aria-hidden="true" />
          )}
          {isEdit ? "Save changes" : "Add crop"}
        </Button>
      </DialogFooter>
    </form>
  )
}

function CropFormDialog({
  open,
  mode,
  crop,
  onOpenChange,
  isSubmitting = false,
  error = null,
  onSubmit,
}: CropFormDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[calc(100svh-2rem)] gap-0 overflow-y-auto rounded-2xl p-4 sm:max-w-lg">
        <CropFormBody
          key={`${open ? "open" : "closed"}-${mode}-${crop?.id ?? "new"}`}
          mode={mode}
          crop={crop}
          onClose={() => onOpenChange(false)}
          isSubmitting={isSubmitting}
          error={error}
          onSubmit={onSubmit}
        />
      </DialogContent>
    </Dialog>
  )
}

export { CropFormDialog }
