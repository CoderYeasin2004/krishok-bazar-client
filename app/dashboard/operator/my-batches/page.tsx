"use client"

import * as React from "react"

import { toast } from "@/components/ui/toast"
import {
  getActiveOperatorCrops,
  getOperatorBatches,
  removeOperatorBatch,
  updateOperatorBatch,
} from "@/lib/action/operator-batches"
import type {
  BatchFormValues,
  OperatorCrop,
} from "@/lib/types/operator-add-batch"
import type { OperatorBatch } from "@/lib/types/operator-my-batches"

import { BatchDeleteDialog } from "./_components/batch-delete-dialog"
import { BatchEditDialog } from "./_components/batch-edit-dialog"
import { OperatorMyBatches } from "./_components/operator-my-batches"

export default function MyBatchesPage() {
  const [batches, setBatches] = React.useState<OperatorBatch[] | null>(null)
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

  const [deletingBatch, setDeletingBatch] =
    React.useState<OperatorBatch | null>(null)
  const [isDeleteOpen, setIsDeleteOpen] = React.useState(false)

  const loadBatches = React.useCallback(async () => {
    const requestId = ++requestRef.current

    setIsLoading(true)
    setError(null)

    try {
      const nextBatches = await getOperatorBatches()

      if (requestId === requestRef.current) {
        setBatches(nextBatches)
      }
    } catch (caughtError) {
      if (requestId === requestRef.current) {
        setError(
          caughtError instanceof Error
            ? caughtError.message
            : "Unable to load batches."
        )
        setBatches(null)
      }
    } finally {
      if (requestId === requestRef.current) {
        setIsLoading(false)
      }
    }
  }, [])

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
    void loadBatches()

    return () => {
      requestRef.current += 1
      cropsRequestRef.current += 1
    }
  }, [loadBatches])

  function handleEditBatch(batch: OperatorBatch) {
    setEditingBatch(batch)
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
    batch: OperatorBatch,
    values: BatchFormValues
  ) {
    const updatedBatch = await updateOperatorBatch(batch, values)

    setBatches((currentBatches) =>
      (currentBatches ?? []).map((currentBatch) =>
        currentBatch._id === updatedBatch._id ? updatedBatch : currentBatch
      )
    )
    setError(null)

    toast.add({
      type: "success",
      title: "Batch updated",
      description: `${updatedBatch.cropName || "Batch"} was saved.`,
    })
  }

  function handleDeleteBatch(batch: OperatorBatch) {
    setDeletingBatch(batch)
    setIsDeleteOpen(true)
  }

  function handleDeleteOpenChange(nextOpen: boolean) {
    setIsDeleteOpen(nextOpen)

    if (!nextOpen) {
      setDeletingBatch(null)
    }
  }

  async function handleConfirmDelete(batch: OperatorBatch) {
    await removeOperatorBatch(batch)

    setBatches((currentBatches) =>
      (currentBatches ?? []).filter(
        (currentBatch) => currentBatch._id !== batch._id
      )
    )
    setError(null)

    toast.add({
      type: "success",
      title: "Batch deleted",
      description: `${batch.cropName || "Batch"} was removed from your batches.`,
    })
  }

  return (
    <>
      <OperatorMyBatches
        batches={batches}
        isLoading={isLoading}
        error={error}
        onRetry={() => void loadBatches()}
        onEdit={handleEditBatch}
        onDelete={handleDeleteBatch}
      />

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
        batch={deletingBatch}
        onOpenChange={handleDeleteOpenChange}
        onConfirm={handleConfirmDelete}
      />
    </>
  )
}
