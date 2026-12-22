"use client"

import * as React from "react"

import { toast } from "@/components/ui/toast"
import {
  createAdminCrop,
  getAdminCrops,
  removeAdminCrop,
  setAdminCropStatus,
  updateAdminCrop,
} from "@/lib/action/admin-crops"
import type {
  AdminCrop,
  CropFormValues,
  CropStatus,
} from "@/lib/types/admin-crops"

import { AdminCropsManagement } from "./_components/admin-crops-management"

export default function AdminCropManagementPage() {
  const [crops, setCrops] = React.useState<AdminCrop[] | null>(null)
  const [isLoading, setIsLoading] = React.useState(true)
  const [error, setError] = React.useState<string | null>(null)

  React.useEffect(() => {
    let isCancelled = false

    async function loadCrops() {
      setIsLoading(true)
      setError(null)

      try {
        const nextCrops = await getAdminCrops()

        if (!isCancelled) {
          setCrops(nextCrops)
        }
      } catch (caughtError) {
        if (!isCancelled) {
          setError(
            caughtError instanceof Error
              ? caughtError.message
              : "Unable to load crops."
          )
          setCrops(null)
        }
      } finally {
        if (!isCancelled) {
          setIsLoading(false)
        }
      }
    }

    void loadCrops()

    return () => {
      isCancelled = true
    }
  }, [])

  async function handleCreateCrop(values: CropFormValues) {
    const createdCrop = await createAdminCrop(values)

    setCrops((currentCrops) => [...(currentCrops ?? []), createdCrop])
    setError(null)

    toast.add({
      type: "success",
      title: "Crop created",
      description: `${createdCrop.name || "Crop"} was added to the catalog.`,
    })
  }

  async function handleUpdateCrop(crop: AdminCrop, values: CropFormValues) {
    const updatedCrop = await updateAdminCrop(crop, values)

    setCrops((currentCrops) =>
      (currentCrops ?? []).map((currentCrop) =>
        currentCrop.id === updatedCrop.id ? updatedCrop : currentCrop
      )
    )
    setError(null)

    toast.add({
      type: "success",
      title: "Crop updated",
      description: `${updatedCrop.name || "Crop"} was saved.`,
    })
  }

  async function handleToggleCropStatus(
    crop: AdminCrop,
    nextStatus: CropStatus
  ) {
    const updatedCrop = await setAdminCropStatus(crop, nextStatus)

    setCrops((currentCrops) =>
      (currentCrops ?? []).map((currentCrop) =>
        currentCrop.id === updatedCrop.id ? updatedCrop : currentCrop
      )
    )
    setError(null)

    toast.add({
      type: "success",
      title:
        updatedCrop.status === "active" ? "Crop activated" : "Crop deactivated",
      description: `${updatedCrop.name || "Crop"} is now ${updatedCrop.status}.`,
    })
  }

  async function handleDeleteCrop(crop: AdminCrop) {
    await removeAdminCrop(crop)

    setCrops((currentCrops) =>
      (currentCrops ?? []).filter((currentCrop) => currentCrop.id !== crop.id)
    )
    setError(null)

    toast.add({
      type: "success",
      title: "Crop deleted",
      description: `${crop.name || "Crop"} was removed from the catalog.`,
    })
  }

  return (
    <AdminCropsManagement
      crops={crops}
      isLoading={isLoading}
      error={error}
      onCreateCrop={handleCreateCrop}
      onUpdateCrop={handleUpdateCrop}
      onDeleteCrop={handleDeleteCrop}
      onToggleCropStatus={handleToggleCropStatus}
    />
  )
}
