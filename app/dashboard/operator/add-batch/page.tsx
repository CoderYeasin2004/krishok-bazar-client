"use client"

import * as React from "react"
import { useRouter } from "next/navigation"

import { toast } from "@/components/ui/toast"
import {
  createOperatorBatch,
  getActiveOperatorCrops,
} from "@/lib/action/operator-batches"
import type {
  BatchFormValues,
  OperatorCrop,
} from "@/lib/types/operator-add-batch"

import { AddBatchForm } from "./_components/add-batch-form"

export default function AddBatchPage() {
  const router = useRouter()
  const [crops, setCrops] = React.useState<OperatorCrop[]>([])
  const [isLoadingCrops, setIsLoadingCrops] = React.useState(true)
  const [cropsError, setCropsError] = React.useState<string | null>(null)
  const requestRef = React.useRef(0)

  const loadCrops = React.useCallback(async () => {
    const requestId = ++requestRef.current

    setIsLoadingCrops(true)
    setCropsError(null)

    try {
      const nextCrops = await getActiveOperatorCrops()

      if (requestId === requestRef.current) {
        setCrops(nextCrops)
      }
    } catch (caughtError) {
      if (requestId === requestRef.current) {
        setCropsError(
          caughtError instanceof Error
            ? caughtError.message
            : "Unable to load active crops."
        )
        setCrops([])
      }
    } finally {
      if (requestId === requestRef.current) {
        setIsLoadingCrops(false)
      }
    }
  }, [])

  React.useEffect(() => {
    const id = window.setTimeout(() => {
      void loadCrops()
    }, 0)

    return () => {
      window.clearTimeout(id)
      requestRef.current += 1
    }
  }, [loadCrops])

  async function handleCreateBatch(values: BatchFormValues) {
    const createdBatch = await createOperatorBatch(values)

    toast.add({
      type: "success",
      title: "Batch created",
      description: `${createdBatch.cropName || "Batch"} is now listed in your batches.`,
    })

    router.push("/dashboard/operator/my-batches")
    router.refresh()
  }

  return (
    <AddBatchForm
      crops={crops}
      isLoadingCrops={isLoadingCrops}
      cropsError={cropsError}
      onRetryCrops={() => void loadCrops()}
      onSubmit={handleCreateBatch}
    />
  )
}
