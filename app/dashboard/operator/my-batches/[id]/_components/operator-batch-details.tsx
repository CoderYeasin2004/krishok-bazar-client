"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  ArrowLeft,
  CalendarDays,
  Leaf,
  Pencil,
  RotateCcw,
  Trash2,
  TriangleAlert,
  UserRound,
  Wallet,
  Weight,
  Wheat,
  type LucideIcon,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/toast"
import {
  getActiveOperatorCrops,
  getOperatorBatchById,
  removeOperatorBatch,
  updateOperatorBatch,
} from "@/lib/action/operator-batches"
import type {
  BatchFormValues,
  OperatorCrop,
} from "@/lib/types/operator-add-batch"
import type {
  OperatorBatch,
  OperatorBatchDetailsProps,
} from "@/lib/types/operator-my-batches"

import { BatchDeleteDialog } from "../../_components/batch-delete-dialog"
import { BatchEditDialog } from "../../_components/batch-edit-dialog"
import {
  formatBatchDate,
  formatBatchDateTime,
  formatBatchPrice,
  getOperatorBatchDisplayStatus,
  operatorBatchStatusLabels,
  operatorBatchStatusStyles,
} from "../../_components/batch-options"

function DetailItem({
  label,
  value,
  icon: Icon,
}: {
  label: string
  value: string
  icon: LucideIcon
}) {
  return (
    <div className="flex items-start gap-3 rounded-xl border bg-muted/20 p-4">
      <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
        <Icon className="size-4" />
      </div>

      <div className="min-w-0">
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="mt-1 break-words text-sm font-medium">{value}</p>
      </div>
    </div>
  )
}

function DetailsSkeleton() {
  return (
    <section className="overflow-hidden rounded-2xl border bg-card shadow-sm">
      <div className="flex items-center gap-3 border-b p-5 sm:p-6">
        <div className="size-12 animate-pulse rounded-xl bg-muted" />
        <div className="space-y-2">
          <div className="h-5 w-40 animate-pulse rounded-md bg-muted" />
          <div className="h-4 w-24 animate-pulse rounded-md bg-muted" />
        </div>
      </div>

      <div className="grid gap-4 p-5 sm:grid-cols-2 sm:p-6 lg:grid-cols-3">
        {Array.from({ length: 9 }).map((_, index) => (
          <div
            key={index}
            className="h-20 animate-pulse rounded-xl bg-muted"
          />
        ))}
      </div>
    </section>
  )
}

function OperatorBatchDetails({ batchId }: OperatorBatchDetailsProps) {
  const router = useRouter()
  const [batch, setBatch] = React.useState<OperatorBatch | null>(null)
  const [isLoading, setIsLoading] = React.useState(true)
  const [error, setError] = React.useState<string | null>(null)
  const requestRef = React.useRef(0)

  const [editingBatch, setEditingBatch] = React.useState<OperatorBatch | null>(
    null
  )
  const [isEditOpen, setIsEditOpen] = React.useState(false)
  const [crops, setCrops] = React.useState<OperatorCrop[]>([])
  const [isLoadingCrops, setIsLoadingCrops] = React.useState(false)
  const [cropsError, setCropsError] = React.useState<string | null>(null)
  const cropsRequestRef = React.useRef(0)
  const cropsLoadedRef = React.useRef(false)
  const cropsLoadingRef = React.useRef(false)

  const [isDeleteOpen, setIsDeleteOpen] = React.useState(false)

  const loadBatch = React.useCallback(async () => {
    const requestId = ++requestRef.current

    setIsLoading(true)
    setError(null)

    try {
      const nextBatch = await getOperatorBatchById(batchId)

      if (requestId === requestRef.current) {
        setBatch(nextBatch)
      }
    } catch (caughtError) {
      if (requestId === requestRef.current) {
        setError(
          caughtError instanceof Error
            ? caughtError.message
            : "Unable to load batch."
        )
        setBatch(null)
      }
    } finally {
      if (requestId === requestRef.current) {
        setIsLoading(false)
      }
    }
  }, [batchId])

  const loadCrops = React.useCallback(async () => {
    if (cropsLoadingRef.current) {
      return
    }

    cropsLoadingRef.current = true
    const requestId = ++cropsRequestRef.current

    setIsLoadingCrops(true)
    setCropsError(null)

    try {
      const nextCrops = await getActiveOperatorCrops()

      if (requestId === cropsRequestRef.current) {
        setCrops(nextCrops)
        cropsLoadedRef.current = true
      }
    } catch (caughtError) {
      if (requestId === cropsRequestRef.current) {
        setCropsError(
          caughtError instanceof Error
            ? caughtError.message
            : "Unable to load active crops."
        )
        setCrops([])
        cropsLoadedRef.current = false
      }
    } finally {
      cropsLoadingRef.current = false

      if (requestId === cropsRequestRef.current) {
        setIsLoadingCrops(false)
      }
    }
  }, [])

  React.useEffect(() => {
    void loadBatch()

    return () => {
      requestRef.current += 1
      cropsRequestRef.current += 1
    }
  }, [loadBatch])

  function handleEditBatch(target: OperatorBatch) {
    setEditingBatch(target)
    setIsEditOpen(true)

    if (!cropsLoadedRef.current) {
      void loadCrops()
    }
  }

  function handleEditOpenChange(nextOpen: boolean) {
    setIsEditOpen(nextOpen)

    if (!nextOpen) {
      setEditingBatch(null)
    }
  }

  async function handleUpdateBatch(
    target: OperatorBatch,
    values: BatchFormValues
  ) {
    const updatedBatch = await updateOperatorBatch(target, values)

    setBatch(updatedBatch)
    setError(null)

    toast.add({
      type: "success",
      title: "Batch updated",
      description: `${updatedBatch.cropName || "Batch"} was saved.`,
    })
  }

  function handleDeleteOpenChange(nextOpen: boolean) {
    setIsDeleteOpen(nextOpen)
  }

  async function handleConfirmDelete(target: OperatorBatch) {
    await removeOperatorBatch(target)

    toast.add({
      type: "success",
      title: "Batch deleted",
      description: `${target.cropName || "Batch"} was removed from your batches.`,
    })

    router.push("/dashboard/operator/my-batches")
    router.refresh()
  }

  const displayStatus = batch ? getOperatorBatchDisplayStatus(batch) : null
  const soldKg = batch ? Math.max(0, batch.totalKg - batch.availableKg) : 0

  return (
    <div className="mx-auto w-full max-w-5xl space-y-7 pb-10">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="mb-2 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
            <Wheat className="size-4 text-primary" />
            <span>Operator Dashboard</span>
            <span>/</span>
            <Link
              href="/dashboard/operator/my-batches"
              className="transition-colors hover:text-foreground"
            >
              My Batches
            </Link>
            <span>/</span>
            <span className="text-foreground">Batch Details</span>
          </div>

          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            {batch?.cropName || "Batch Details"}
          </h1>

          <p className="mt-2 text-sm text-muted-foreground">
            View batch details and manage its quantity, pricing and harvest
            date.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/dashboard/operator/my-batches"
            className="inline-flex h-9 items-center justify-center gap-2 rounded-lg border px-3 text-sm font-medium transition-colors hover:bg-accent"
          >
            <ArrowLeft className="size-4" />
            Back
          </Link>

          {batch && (
            <>
              <Button
                type="button"
                variant="outline"
                onClick={() => handleEditBatch(batch)}
                disabled={batch.status !== "open"}
                title={
                  batch.status !== "open"
                    ? "Only open batches can be edited"
                    : "Edit Batch"
                }
                className="gap-2"
              >
                <Pencil className="size-4" />
                Edit Batch
              </Button>

              <Button
                type="button"
                variant="destructive"
                onClick={() => setIsDeleteOpen(true)}
                className="gap-2"
              >
                <Trash2 className="size-4" />
                Delete Batch
              </Button>
            </>
          )}
        </div>
      </div>

      {isLoading ? (
        <DetailsSkeleton />
      ) : error ? (
        <section className="overflow-hidden rounded-2xl border bg-card shadow-sm">
          <div className="flex flex-col items-center justify-center px-5 py-16 text-center">
            <div className="mb-4 flex size-16 items-center justify-center rounded-2xl bg-destructive/10 text-destructive">
              <TriangleAlert className="size-7" />
            </div>

            <h2 className="text-lg font-semibold">Unable to load batch</h2>

            <p className="mt-2 max-w-sm text-sm text-muted-foreground">
              {error}
            </p>

            <div className="mt-5 flex flex-wrap justify-center gap-2">
              <button
                type="button"
                onClick={() => void loadBatch()}
                className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border px-4 text-sm font-medium transition-colors hover:bg-accent"
              >
                <RotateCcw className="size-4" />
                Try again
              </button>

              <Link
                href="/dashboard/operator/my-batches"
                className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
              >
                <ArrowLeft className="size-4" />
                Back to My Batches
              </Link>
            </div>
          </div>
        </section>
      ) : batch ? (
        <section className="overflow-hidden rounded-2xl border bg-card shadow-sm">
          <div className="flex flex-col gap-4 border-b p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div className="flex items-center gap-3">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Leaf className="size-5" />
              </div>

              <div className="min-w-0">
                <h2 className="truncate text-lg font-semibold">
                  {batch.cropName || "—"}
                </h2>
                <p className="mt-0.5 text-sm text-muted-foreground">
                  {batch.category || "Crop batch"}
                </p>
              </div>
            </div>

            {displayStatus && (
              <span
                className={`inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${operatorBatchStatusStyles[displayStatus]}`}
              >
                <span className="size-1.5 rounded-full bg-current" />
                {operatorBatchStatusLabels[displayStatus]}
              </span>
            )}
          </div>

          <div className="grid gap-4 p-5 sm:grid-cols-2 sm:p-6 lg:grid-cols-3">
            <DetailItem
              label="Crop"
              value={batch.cropName || "—"}
              icon={Leaf}
            />
            <DetailItem
              label="Category"
              value={batch.category || "—"}
              icon={Wheat}
            />
            <DetailItem
              label="Farm Name"
              value={batch.farmName || "—"}
              icon={Wheat}
            />
            <DetailItem
              label="Operator"
              value={batch.operatorName || "—"}
              icon={UserRound}
            />
            <DetailItem
              label="Operator Email"
              value={batch.operatorEmail || "—"}
              icon={UserRound}
            />
            <DetailItem
              label="Harvest Date"
              value={formatBatchDate(batch.harvestDate)}
              icon={CalendarDays}
            />
            <DetailItem
              label="Total Quantity"
              value={`${batch.totalKg.toLocaleString("en-BD")} kg`}
              icon={Weight}
            />
            <DetailItem
              label="Available Quantity"
              value={`${batch.availableKg.toLocaleString("en-BD")} kg`}
              icon={Weight}
            />
            <DetailItem
              label="Sold Quantity"
              value={`${soldKg.toLocaleString("en-BD")} kg`}
              icon={Weight}
            />
            <DetailItem
              label="Price Per KG"
              value={formatBatchPrice(batch.pricePerKg)}
              icon={Wallet}
            />
            <DetailItem
              label="Total Batch Value"
              value={formatBatchPrice(batch.totalKg * batch.pricePerKg)}
              icon={Wallet}
            />
            <DetailItem
              label="Created At"
              value={formatBatchDateTime(batch.createdAt)}
              icon={CalendarDays}
            />
            <DetailItem
              label="Last Updated"
              value={formatBatchDateTime(batch.updatedAt)}
              icon={CalendarDays}
            />
          </div>
        </section>
      ) : null}

      <BatchEditDialog
        open={isEditOpen}
        batch={editingBatch}
        crops={crops}
        isLoadingCrops={isLoadingCrops}
        cropsError={cropsError}
        onRetryCrops={() => void loadCrops()}
        onOpenChange={handleEditOpenChange}
        onSubmit={handleUpdateBatch}
      />

      <BatchDeleteDialog
        open={isDeleteOpen}
        batch={batch}
        onOpenChange={handleDeleteOpenChange}
        onConfirm={handleConfirmDelete}
      />
    </div>
  )
}

export { OperatorBatchDetails }
