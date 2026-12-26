"use client"

import * as React from "react"

import { AdminBatchesManagement } from "./_components/admin-batches-management"
import { fetchAdminBatches } from "@/lib/api/admin-batches"
import type {
  AdminBatch,
  BatchStatus,
  BatchStatusFilter,
} from "@/lib/types/admin-batches"

export default function AdminBatchesPage() {
  const [batches, setBatches] = React.useState<AdminBatch[] | null>(null)
  const [isLoading, setIsLoading] = React.useState(true)
  const [error, setError] = React.useState<string | null>(null)
  const [statusFilter, setStatusFilter] = React.useState<BatchStatusFilter>(
    "all"
  )
  const [page, setPage] = React.useState(1)
  const [limit, setLimit] = React.useState(10)
  const [total, setTotal] = React.useState<number | null>(null)
  const [totalPages, setTotalPages] = React.useState<number | null>(null)

  React.useEffect(() => {
    let cancelled = false

    async function load() {
      try {
        const response = await fetchAdminBatches({
          status: statusFilter === "all" ? undefined : statusFilter,
          page,
          limit,
        })

        if (!cancelled) {
          const mappedBatches = response.data.batches.map(
            (batch): AdminBatch => ({
              id: batch._id,
              title: batch.title,
              imageUrl: batch.imageUrl ?? null,
              operatorName: batch.operatorName ?? null,
              cropName: batch.cropName ?? null,
              harvestDate: batch.harvestDate ?? null,
              soldKg: batch.soldKg ?? null,
              totalKg: batch.totalKg ?? null,
              status: batch.status as BatchStatus,
            })
          )

          setBatches(mappedBatches)
          setTotal(response.data.total ?? null)
          setTotalPages(response.data.totalPages ?? null)
          setError(null)
        }
      } catch (caughtError) {
        if (!cancelled) {
          setError(
            caughtError instanceof Error
              ? caughtError.message
              : "Unable to load batches."
          )
          setBatches(null)
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false)
        }
      }
    }

    void load()

    return () => {
      cancelled = true
    }
  }, [statusFilter, page, limit])

  return (
    <AdminBatchesManagement
      batches={batches}
      isLoading={isLoading}
      error={error}
      statusFilter={statusFilter}
      onStatusFilterChange={setStatusFilter}
      total={total}
      page={page}
      totalPages={totalPages}
    />
  )
}
