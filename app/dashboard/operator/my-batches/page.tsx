"use client"

import * as React from "react"

import { toast } from "@/components/ui/toast"
import {
  getActiveOperatorCrops,
  getOperatorBatches,
  removeOperatorBatch,
  updateOperatorBatch,
  updateOperatorBatchStatus,
} from "@/lib/action/operator-batches"
import type {
  BatchFormValues,
  OperatorCrop,
} from "@/lib/types/operator-add-batch"
import type {
  BatchStatusChangeAction,
  OperatorBatch,
} from "@/lib/types/operator-my-batches"

import { BatchCancelDialog } from "./_components/batch-cancel-dialog"
import {
  getOperatorBatchStatusSuccessDescription,
  operatorBatchStatusSuccessTitles,
} from "./_components/batch-options"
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

  const [updatingStatusBatchId, setUpdatingStatusBatchId] = React.useState<
    string | null
  >(null)
  const [cancellingBatch, setCancellingBatch] =
    React.useState<OperatorBatch | null>(null)
  const [isCancelOpen, setIsCancelOpen] = React.useState(false)

  const fetchBatches = React.useCallback(async () => {
    const requestId = ++requestRef.current

    try {
      const nextBatches = await getOperatorBatches()

      if (requestId === requestRef.current) {
        setBatches(nextBatches)
        setError(null)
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

  const loadBatches = React.useCallback(async () => {
    setIsLoading(true)
    setError(null)
    await fetchBatches()
  }, [fetchBatches])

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
    const id = window.setTimeout(() => {
      void fetchBatches()
    }, 0)

    return () => {
      window.clearTimeout(id)
      requestRef.current += 1
      cropsRequestRef.current += 1
    }
  }, [fetchBatches])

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

  async function performStatusUpdate(
    batch: OperatorBatch,
    nextStatus: BatchStatusChangeAction
  ) {
    setUpdatingStatusBatchId(batch._id)

    try {
      const updatedBatch = await updateOperatorBatchStatus(batch, nextStatus)

      setBatches((currentBatches) =>
        (currentBatches ?? []).map((currentBatch) =>
          currentBatch._id === updatedBatch._id ? updatedBatch : currentBatch
        )
      )
      setError(null)

      toast.add({
        type: "success",
        title: operatorBatchStatusSuccessTitles[nextStatus],
        description: getOperatorBatchStatusSuccessDescription(
          nextStatus,
          updatedBatch.cropName
        ),
      })

      return updatedBatch
    } finally {
      setUpdatingStatusBatchId(null)
    }
  }

  async function handleStatusChange(
    batch: OperatorBatch,
    nextStatus: BatchStatusChangeAction
  ) {
    if (nextStatus === "cancelled") {
      setCancellingBatch(batch)
      setIsCancelOpen(true)
      return
    }

    try {
      await performStatusUpdate(batch, nextStatus)
    } catch (caughtError) {
      toast.add({
        type: "error",
        title: "Status update failed",
        description:
          caughtError instanceof Error
            ? caughtError.message
            : "Unable to update batch status.",
      })
    }
  }

  function handleCancelOpenChange(nextOpen: boolean) {
    setIsCancelOpen(nextOpen)

    if (!nextOpen) {
      setCancellingBatch(null)
    }
  }

  async function handleConfirmCancel(batch: OperatorBatch) {
    await performStatusUpdate(batch, "cancelled")
  }

  return (
    <>
      <OperatorMyBatches
        batches={batches}
        isLoading={isLoading}
        error={error}
        updatingStatusBatchId={updatingStatusBatchId}
        onRetry={() => void loadBatches()}
        onEdit={handleEditBatch}
        onDelete={handleDeleteBatch}
        onStatusChange={handleStatusChange}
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

      <BatchCancelDialog
        open={isCancelOpen}
        batch={cancellingBatch}
        onOpenChange={handleCancelOpenChange}
        onConfirm={handleConfirmCancel}
      />
    </>
  )
}
