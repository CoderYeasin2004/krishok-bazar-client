"use client"

import * as React from "react"
import { Plus, SearchX, Sprout } from "lucide-react"
import { motion } from "motion/react"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import type {
  AdminCrop,
  AdminCropsManagementProps,
  CropCategoryFilter,
  CropConfirmAction,
  CropFormMode,
  CropFormValues,
  CropStatus,
} from "@/lib/types/admin-crops"

import { CropConfirmDialog } from "./crop-confirm-dialog"
import { CropFormDialog } from "./crop-form-dialog"
import { CropsTable } from "./crops-table"
import { CropsToolbar } from "./crops-toolbar"

const easeOut: [number, number, number, number] = [0.22, 1, 0.36, 1]

function AdminCropsManagement({
  crops = null,
  isLoading = false,
  error = null,
  onCreateCrop,
  onUpdateCrop,
  onDeleteCrop,
  onToggleCropStatus,
}: AdminCropsManagementProps) {
  const [searchQuery, setSearchQuery] = React.useState("")
  const [categoryFilter, setCategoryFilter] =
    React.useState<CropCategoryFilter>("all")

  const [formOpen, setFormOpen] = React.useState(false)
  const [formMode, setFormMode] = React.useState<CropFormMode>("create")
  const [formCrop, setFormCrop] = React.useState<AdminCrop | null>(null)
  const [isFormSubmitting, setIsFormSubmitting] = React.useState(false)
  const [formError, setFormError] = React.useState<string | null>(null)

  const [confirmOpen, setConfirmOpen] = React.useState(false)
  const [confirmCrop, setConfirmCrop] = React.useState<AdminCrop | null>(null)
  const [confirmAction, setConfirmAction] =
    React.useState<CropConfirmAction | null>(null)
  const [isConfirmSubmitting, setIsConfirmSubmitting] = React.useState(false)
  const [confirmError, setConfirmError] = React.useState<string | null>(null)

  const allCrops = React.useMemo(() => crops ?? [], [crops])
  const normalizedQuery = searchQuery.trim().toLowerCase()

  const filteredCrops = React.useMemo(() => {
    return allCrops.filter((crop) => {
      if (categoryFilter !== "all" && crop.category !== categoryFilter) {
        return false
      }

      if (!normalizedQuery) {
        return true
      }

      return crop.name.toLowerCase().includes(normalizedQuery)
    })
  }, [allCrops, categoryFilter, normalizedQuery])

  const hasCrops = allCrops.length > 0
  const hasActiveFilters =
    normalizedQuery.length > 0 || categoryFilter !== "all"

  function clearFilters() {
    setSearchQuery("")
    setCategoryFilter("all")
  }

  function handleOpenCreate() {
    setFormMode("create")
    setFormCrop(null)
    setFormError(null)
    setFormOpen(true)
  }

  function handleOpenEdit(crop: AdminCrop) {
    setFormMode("edit")
    setFormCrop(crop)
    setFormError(null)
    setFormOpen(true)
  }

  function handleFormOpenChange(nextOpen: boolean) {
    if (isFormSubmitting && !nextOpen) {
      return
    }

    setFormOpen(nextOpen)

    if (!nextOpen) {
      setFormError(null)
    }
  }

  async function handleFormSubmit(values: CropFormValues) {
    setIsFormSubmitting(true)
    setFormError(null)

    try {
      if (formMode === "edit" && formCrop) {
        await onUpdateCrop?.(formCrop, values)
      } else {
        await onCreateCrop?.(values)
      }

      setFormOpen(false)
    } catch (caughtError) {
      setFormError(
        caughtError instanceof Error
          ? caughtError.message
          : "Unable to save crop."
      )
    } finally {
      setIsFormSubmitting(false)
    }
  }

  function handleRequestDelete(crop: AdminCrop) {
    setConfirmCrop(crop)
    setConfirmAction("delete")
    setConfirmError(null)
    setConfirmOpen(true)
  }

  function handleRequestToggleStatus(crop: AdminCrop) {
    setConfirmCrop(crop)
    setConfirmAction("toggle-status")
    setConfirmError(null)
    setConfirmOpen(true)
  }

  function handleConfirmOpenChange(nextOpen: boolean) {
    if (isConfirmSubmitting && !nextOpen) {
      return
    }

    setConfirmOpen(nextOpen)

    if (!nextOpen) {
      setConfirmError(null)
    }
  }

  async function handleConfirmAction() {
    if (!confirmCrop || !confirmAction) {
      return
    }

    setIsConfirmSubmitting(true)
    setConfirmError(null)

    try {
      if (confirmAction === "delete") {
        await onDeleteCrop?.(confirmCrop)
      } else {
        const nextStatus: CropStatus =
          confirmCrop.status === "active" ? "inactive" : "active"
        await onToggleCropStatus?.(confirmCrop, nextStatus)
      }

      setConfirmOpen(false)
    } catch (caughtError) {
      setConfirmError(
        caughtError instanceof Error
          ? caughtError.message
          : "Unable to complete this action."
      )
    } finally {
      setIsConfirmSubmitting(false)
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <motion.header
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: easeOut }}
        className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
      >
        <div className="flex flex-col gap-1.5">
          <p className="text-xs font-semibold tracking-[0.18em] text-primary/70 uppercase">
            Admin Console
          </p>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Crop Management
          </h1>
          <p className="max-w-2xl text-sm text-muted-foreground">
            Manage the crop catalog, seasons and availability across Krishok
            Bazar.
          </p>
        </div>

        <Button
          type="button"
          onClick={handleOpenCreate}
          className="w-full rounded-xl shadow-sm shadow-primary/25 sm:w-auto"
        >
          <Plus aria-hidden="true" />
          Add Crop
        </Button>
      </motion.header>

      {error ? (
        <div
          role="alert"
          className="rounded-2xl border border-destructive/20 bg-destructive/5 px-4 py-3 text-sm text-destructive"
        >
          {error}
        </div>
      ) : null}

      <motion.section
        aria-label="Crops list"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: easeOut, delay: 0.08 }}
      >
        <Card className="gap-0 rounded-2xl border-0 pt-0 shadow-sm ring-1 shadow-primary/5 ring-border/70 [--card-spacing:0]">
          <div className="border-b border-border/70 p-4">
            <CropsToolbar
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              categoryFilter={categoryFilter}
              onCategoryFilterChange={setCategoryFilter}
            />
          </div>

          {!isLoading && hasCrops ? (
            <div className="flex items-center justify-between gap-2 border-b border-border/70 bg-muted/20 px-4 py-2.5 text-xs text-muted-foreground">
              <span aria-live="polite">
                {filteredCrops.length === allCrops.length
                  ? `${allCrops.length} ${allCrops.length === 1 ? "crop" : "crops"}`
                  : `Showing ${filteredCrops.length} of ${allCrops.length} crops`}
              </span>
            </div>
          ) : null}

          {isLoading ? (
            <CropsTable
              crops={[]}
              isLoading
              onEdit={handleOpenEdit}
              onRequestDelete={handleRequestDelete}
              onRequestToggleStatus={handleRequestToggleStatus}
            />
          ) : hasCrops && filteredCrops.length > 0 ? (
            <CropsTable
              crops={filteredCrops}
              onEdit={handleOpenEdit}
              onRequestDelete={handleRequestDelete}
              onRequestToggleStatus={handleRequestToggleStatus}
            />
          ) : hasCrops && hasActiveFilters ? (
            <div className="p-4 sm:p-6">
              <Empty className="border border-dashed border-border/80 bg-muted/20 py-12">
                <EmptyHeader>
                  <EmptyMedia
                    variant="icon"
                    className="size-11 rounded-xl bg-primary/10 text-primary ring-1 ring-primary/10 [&_svg:not([class*='size-'])]:size-5"
                  >
                    <SearchX aria-hidden="true" />
                  </EmptyMedia>
                  <EmptyTitle className="text-sm font-semibold">
                    No crops match your filters
                  </EmptyTitle>
                  <EmptyDescription>
                    Try a different crop name or category filter.
                  </EmptyDescription>
                </EmptyHeader>
                <EmptyContent>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={clearFilters}
                    className="rounded-lg"
                  >
                    Clear filters
                  </Button>
                </EmptyContent>
              </Empty>
            </div>
          ) : (
            <div className="p-4 sm:p-6">
              <Empty className="border border-dashed border-border/80 bg-muted/20 py-12">
                <EmptyHeader>
                  <EmptyMedia
                    variant="icon"
                    className="size-11 rounded-xl bg-primary/10 text-primary ring-1 ring-primary/10 [&_svg:not([class*='size-'])]:size-5"
                  >
                    <Sprout aria-hidden="true" />
                  </EmptyMedia>
                  <EmptyTitle className="text-sm font-semibold">
                    No crops yet
                  </EmptyTitle>
                  <EmptyDescription>
                    Crops added to the catalog will appear here once the crops
                    API is connected.
                  </EmptyDescription>
                </EmptyHeader>
                <EmptyContent>
                  <Button
                    type="button"
                    size="sm"
                    onClick={handleOpenCreate}
                    className="rounded-lg shadow-sm shadow-primary/25"
                  >
                    <Plus aria-hidden="true" />
                    Add crop
                  </Button>
                </EmptyContent>
              </Empty>
            </div>
          )}
        </Card>
      </motion.section>

      <CropFormDialog
        open={formOpen}
        mode={formMode}
        crop={formCrop}
        onOpenChange={handleFormOpenChange}
        isSubmitting={isFormSubmitting}
        error={formError}
        onSubmit={handleFormSubmit}
      />

      <CropConfirmDialog
        open={confirmOpen}
        crop={confirmCrop}
        action={confirmAction}
        onOpenChange={handleConfirmOpenChange}
        isSubmitting={isConfirmSubmitting}
        error={confirmError}
        onConfirm={handleConfirmAction}
      />
    </div>
  )
}

export { AdminCropsManagement }
export type { AdminCropsManagementProps }
