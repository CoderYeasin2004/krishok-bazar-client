"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import type { ElementType } from "react"
import {
  BadgeCheck,
  ChevronDown,
  Eye,
  Filter,
  Leaf,
  Loader2,
  Package,
  Pencil,
  Plus,
  RotateCcw,
  Search,
  ShoppingBasket,
  Trash2,
  TriangleAlert,
  Truck,
  Wheat,
} from "lucide-react"

import { cn } from "@/lib/utils"
import type {
  BatchStatusChangeAction,
  OperatorBatch,
  OperatorBatchStatus,
  OperatorMyBatchesProps,
} from "@/lib/types/operator-my-batches"

import {
  formatBatchDate,
  formatBatchPrice,
  getOperatorBatchDisplayStatus,
  operatorBatchStatusLabels,
  operatorBatchStatusStyles,
} from "./batch-options"

const inputClass =
  "h-10 w-full rounded-lg border border-input bg-background px-3 text-sm outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/15"

function StatusBadge({
  status,
}: {
  status: OperatorBatchStatus
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold",
        operatorBatchStatusStyles[status],
      )}
    >
      <span className="size-1.5 rounded-full bg-current" />
      {operatorBatchStatusLabels[status]}
    </span>
  )
}

function BatchStatusActions({
  batch,
  onStatusChange,
  isUpdating = false,
}: {
  batch: OperatorBatch
  onStatusChange?: (
    batch: OperatorBatch,
    nextStatus: BatchStatusChangeAction
  ) => void | Promise<void>
  isUpdating?: boolean
}) {
  if (!onStatusChange) {
    return null
  }

  const status = getOperatorBatchDisplayStatus(batch)

  if (status !== "open" && status !== "dispatched") {
    return null
  }

  return (
    <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1">
      {status === "open" && (
        <>
          <button
            type="button"
            disabled={isUpdating}
            onClick={() => void onStatusChange(batch, "dispatched")}
            className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 transition-colors hover:underline disabled:cursor-not-allowed disabled:opacity-50 dark:text-blue-400"
          >
            {isUpdating ? <Loader2 className="size-3 animate-spin" /> : null}
            Mark Dispatched
          </button>

          <button
            type="button"
            disabled={isUpdating}
            onClick={() => void onStatusChange(batch, "cancelled")}
            className="inline-flex items-center gap-1 text-xs font-medium text-destructive transition-colors hover:underline disabled:cursor-not-allowed disabled:opacity-50"
          >
            Cancel
          </button>
        </>
      )}

      {status === "dispatched" && (
        <button
          type="button"
          disabled={isUpdating}
          onClick={() => void onStatusChange(batch, "delivered")}
          className="inline-flex items-center gap-1 text-xs font-medium text-violet-600 transition-colors hover:underline disabled:cursor-not-allowed disabled:opacity-50 dark:text-violet-400"
        >
          {isUpdating ? <Loader2 className="size-3 animate-spin" /> : null}
          Mark Delivered
        </button>
      )}
    </div>
  )
}

function BatchImage() {
  return (
    <div className="flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-primary/10">
      <Leaf className="size-5 text-primary" />
    </div>
  )
}

function SummaryCard({
  title,
  value,
  description,
  icon: Icon,
  isLoading = false,
}: {
  title: string
  value: number
  description: string
  icon: ElementType
  isLoading?: boolean
}) {
  return (
    <div className="rounded-2xl border bg-card p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">{title}</p>

        <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <Icon className="size-5" />
        </div>
      </div>

      {isLoading ? (
        <div
          className="mt-4 h-8 w-16 animate-pulse rounded-md bg-muted"
          aria-hidden="true"
        />
      ) : (
        <p className="mt-4 text-2xl font-bold tracking-tight">
          {value.toLocaleString("en-BD")}
        </p>
      )}

      <p className="mt-1 text-xs text-muted-foreground">
        {description}
      </p>
    </div>
  )
}

function BatchActions({
  batch,
  onEdit,
  onDelete,
}: {
  batch: OperatorBatch
  onEdit?: (batch: OperatorBatch) => void
  onDelete?: (batch: OperatorBatch) => void
}) {
  return (
    <div className="flex items-center justify-end gap-1">
      <Link
        href={`/dashboard/operator/my-batches/${batch._id}`}
        title="View Details"
        className="inline-flex size-9 items-center justify-center rounded-lg transition-colors hover:bg-accent"
      >
        <Eye className="size-4" />
        <span className="sr-only">View Details</span>
      </Link>

      <button
        type="button"
        title="Edit Batch"
        disabled={!onEdit || batch.status !== "open"}
        onClick={() => onEdit?.(batch)}
        className="inline-flex size-9 items-center justify-center rounded-lg transition-colors hover:bg-accent disabled:cursor-not-allowed disabled:opacity-40"
      >
        <Pencil className="size-4" />
        <span className="sr-only">Edit Batch</span>
      </button>

      <button
        type="button"
        title="Delete Batch"
        disabled={!onDelete}
        onClick={() => onDelete?.(batch)}
        className="inline-flex size-9 items-center justify-center rounded-lg text-destructive transition-colors hover:bg-destructive/10 disabled:cursor-not-allowed disabled:opacity-40"
      >
        <Trash2 className="size-4" />
        <span className="sr-only">Delete Batch</span>
      </button>
    </div>
  )
}

function BatchRow({
  batch,
  onEdit,
  onDelete,
  onStatusChange,
  isUpdatingStatus,
}: {
  batch: OperatorBatch
  onEdit?: (batch: OperatorBatch) => void
  onDelete?: (batch: OperatorBatch) => void
  onStatusChange?: (
    batch: OperatorBatch,
    nextStatus: BatchStatusChangeAction
  ) => void | Promise<void>
  isUpdatingStatus?: boolean
}) {
  const displayStatus = getOperatorBatchDisplayStatus(batch)
  const soldKg = Math.max(0, batch.totalKg - batch.availableKg)

  return (
    <tr className="border-b last:border-0 transition-colors hover:bg-muted/30">
      <td className="px-5 py-4">
        <div className="flex min-w-56 items-center gap-3">
          <BatchImage />

          <div className="min-w-0">
            <p className="font-medium">{batch.cropName || "—"}</p>
            <p className="mt-1 max-w-52 truncate text-xs text-muted-foreground">
              {batch.category || "—"}
            </p>
          </div>
        </div>
      </td>

      <td className="whitespace-nowrap px-5 py-4">
        <p className="font-medium">
          {soldKg.toLocaleString("en-BD")} kg sold
        </p>

        <p className="mt-1 text-xs text-muted-foreground">
          {batch.availableKg.toLocaleString("en-BD")} kg left
        </p>
      </td>

      <td className="whitespace-nowrap px-5 py-4 font-medium">
        {formatBatchPrice(batch.pricePerKg)}
        <span className="text-xs font-normal text-muted-foreground">
          {" "}/ kg
        </span>
      </td>

      <td className="whitespace-nowrap px-5 py-4 text-sm text-muted-foreground">
        {formatBatchDate(batch.harvestDate)}
      </td>

      <td className="px-5 py-4">
        <StatusBadge status={displayStatus} />
        <BatchStatusActions
          batch={batch}
          onStatusChange={onStatusChange}
          isUpdating={isUpdatingStatus}
        />
      </td>

      <td className="px-5 py-4">
        <BatchActions
          batch={batch}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      </td>
    </tr>
  )
}

function BatchCard({
  batch,
  onEdit,
  onDelete,
  onStatusChange,
  isUpdatingStatus,
}: {
  batch: OperatorBatch
  onEdit?: (batch: OperatorBatch) => void
  onDelete?: (batch: OperatorBatch) => void
  onStatusChange?: (
    batch: OperatorBatch,
    nextStatus: BatchStatusChangeAction
  ) => void | Promise<void>
  isUpdatingStatus?: boolean
}) {
  const displayStatus = getOperatorBatchDisplayStatus(batch)
  const soldKg = Math.max(0, batch.totalKg - batch.availableKg)

  return (
    <div className="rounded-xl border bg-card p-4">
      <div className="flex items-start gap-3">
        <BatchImage />

        <div className="min-w-0 flex-1">
          <p className="font-semibold">{batch.cropName || "—"}</p>

          <p className="mt-1 truncate text-xs text-muted-foreground">
            {batch.category || "—"}
          </p>

          <div className="mt-2">
            <StatusBadge status={displayStatus} />
            <BatchStatusActions
              batch={batch}
              onStatusChange={onStatusChange}
              isUpdating={isUpdatingStatus}
            />
          </div>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 border-y py-3">
        <div>
          <p className="text-xs text-muted-foreground">Sold / Total</p>
          <p className="mt-1 text-sm font-semibold">
            {soldKg.toLocaleString("en-BD")} / {batch.totalKg.toLocaleString("en-BD")} kg
          </p>
        </div>

        <div>
          <p className="text-xs text-muted-foreground">Available</p>
          <p className="mt-1 text-sm font-semibold">
            {batch.availableKg.toLocaleString("en-BD")} kg
          </p>
        </div>

        <div>
          <p className="text-xs text-muted-foreground">Price / KG</p>
          <p className="mt-1 text-sm font-semibold">
            {formatBatchPrice(batch.pricePerKg)}
          </p>
        </div>

        <div>
          <p className="text-xs text-muted-foreground">Harvest Date</p>
          <p className="mt-1 text-sm font-medium">
            {formatBatchDate(batch.harvestDate)}
          </p>
        </div>

        <div className="col-span-2">
          <p className="text-xs text-muted-foreground">Farm</p>
          <p className="mt-1 text-sm font-medium">{batch.farmName || "—"}</p>
        </div>
      </div>

      <div className="mt-3 flex items-center gap-2">
        <Link
          href={`/dashboard/operator/my-batches/${batch._id}`}
          className="flex h-10 flex-1 items-center justify-center gap-2 rounded-lg border text-sm font-medium transition-colors hover:bg-accent"
        >
          <Eye className="size-4" />
          View Details
        </Link>

        <button
          type="button"
          title="Edit Batch"
          disabled={!onEdit || batch.status !== "open"}
          onClick={() => onEdit?.(batch)}
          className="inline-flex size-10 items-center justify-center rounded-lg border transition-colors hover:bg-accent disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Pencil className="size-4" />
          <span className="sr-only">Edit Batch</span>
        </button>

        <button
          type="button"
          title="Delete Batch"
          disabled={!onDelete}
          onClick={() => onDelete?.(batch)}
          className="inline-flex size-10 items-center justify-center rounded-lg border text-destructive transition-colors hover:bg-destructive/10 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Trash2 className="size-4" />
          <span className="sr-only">Delete Batch</span>
        </button>
      </div>
    </div>
  )
}

function EmptyState({
  hasFilter,
}: {
  hasFilter: boolean
}) {
  return (
    <div className="flex flex-col items-center justify-center px-5 py-16 text-center">
      <div className="mb-4 flex size-16 items-center justify-center rounded-2xl bg-primary/10">
        {hasFilter ? (
          <Search className="size-7 text-primary" />
        ) : (
          <Wheat className="size-7 text-primary" />
        )}
      </div>

      <h3 className="text-lg font-semibold">
        {hasFilter ? "No matching batches" : "No batches yet"}
      </h3>

      <p className="mt-2 max-w-sm text-sm text-muted-foreground">
        {hasFilter
          ? "Try changing your search keyword or status filter."
          : "You haven't created any harvest batches yet. Add your first batch to start receiving pre-orders."}
      </p>

      {!hasFilter && (
        <Link
          href="/dashboard/operator/add-batch"
          className="mt-5 inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          <Plus className="size-4" />
          Create Your First Batch
        </Link>
      )}
    </div>
  )
}

function ErrorState({
  message,
  onRetry,
}: {
  message: string
  onRetry?: () => void
}) {
  return (
    <div className="flex flex-col items-center justify-center px-5 py-16 text-center">
      <div className="mb-4 flex size-16 items-center justify-center rounded-2xl bg-destructive/10 text-destructive">
        <TriangleAlert className="size-7" />
      </div>

      <h3 className="text-lg font-semibold">Unable to load batches</h3>

      <p className="mt-2 max-w-sm text-sm text-muted-foreground">{message}</p>

      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-5 inline-flex h-10 items-center justify-center gap-2 rounded-lg border px-4 text-sm font-medium transition-colors hover:bg-accent"
        >
          <RotateCcw className="size-4" />
          Try again
        </button>
      )}
    </div>
  )
}

export function OperatorMyBatches({
  batches = [],
  isLoading = false,
  error = null,
  updatingStatusBatchId = null,
  onRetry,
  onEdit,
  onDelete,
  onStatusChange,
}: OperatorMyBatchesProps) {
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] =
    useState<OperatorBatchStatus | "all">("all")

  const allBatches = useMemo(() => batches ?? [], [batches])

  const filteredBatches = useMemo(() => {
    const query = search.trim().toLowerCase()

    return allBatches.filter((batch) => {
      const searchable = [
        batch.cropName,
        batch.category,
        batch.farmName ?? "",
      ].join(" ").toLowerCase()

      const matchesSearch = !query || searchable.includes(query)
      const matchesStatus =
        statusFilter === "all" ||
        getOperatorBatchDisplayStatus(batch) === statusFilter

      return matchesSearch && matchesStatus
    })
  }, [allBatches, search, statusFilter])

  const openCount = allBatches.filter(
    (batch) => getOperatorBatchDisplayStatus(batch) === "open"
  ).length

  const dispatchedCount = allBatches.filter(
    (batch) => getOperatorBatchDisplayStatus(batch) === "dispatched"
  ).length

  const deliveredCount = allBatches.filter(
    (batch) => getOperatorBatchDisplayStatus(batch) === "delivered"
  ).length

  const hasFilter = search.trim() !== "" || statusFilter !== "all"
  const hasBatches = allBatches.length > 0
  const isSummaryLoading = isLoading || batches === null

  return (
    <div className="mx-auto w-full max-w-6xl space-y-7 pb-10">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm text-muted-foreground">
            <Wheat className="size-4 text-primary" />
            <span>Operator Dashboard</span>
            <span>/</span>
            <span className="text-foreground">My Batches</span>
          </div>

          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            My Batches
          </h1>

          <p className="mt-2 text-sm text-muted-foreground">
            Manage your harvest batches and track their progress.
          </p>
        </div>

        <Link
          href="/dashboard/operator/add-batch"
          className="inline-flex h-10 w-fit items-center justify-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          <Plus className="size-4" />
          Add New Batch
        </Link>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <SummaryCard
          title="Total Batches"
          value={allBatches.length}
          icon={Package}
          description="All created batches"
          isLoading={isSummaryLoading}
        />

        <SummaryCard
          title="Open Batches"
          value={openCount}
          icon={ShoppingBasket}
          description="Available for pre-orders"
          isLoading={isSummaryLoading}
        />

        <SummaryCard
          title="Dispatched"
          value={dispatchedCount}
          icon={Truck}
          description="Currently dispatched"
          isLoading={isSummaryLoading}
        />

        <SummaryCard
          title="Delivered"
          value={deliveredCount}
          icon={BadgeCheck}
          description="Successfully delivered"
          isLoading={isSummaryLoading}
        />
      </div>

      {/* Batch List */}
      <section className="overflow-hidden rounded-2xl border bg-card shadow-sm">
        <div className="flex flex-col gap-4 border-b p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-semibold">All Harvest Batches</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              View and manage your listed harvest batches.
            </p>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search batches..."
                className={cn(inputClass, "pl-9 sm:w-56")}
              />
            </div>

            {/* Status Filter */}
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

              <select
                value={statusFilter}
                onChange={(event) =>
                  setStatusFilter(
                    event.target.value as OperatorBatchStatus | "all"
                  )
                }
                className={cn(
                  inputClass,
                  "appearance-none pl-9 pr-9 sm:w-40",
                )}
              >
                <option value="all">All Status</option>
                <option value="open">Open</option>
                <option value="dispatched">Dispatched</option>
                <option value="delivered">Delivered</option>
                <option value="cancelled">Cancelled</option>
                <option value="closed">Closed</option>
                <option value="sold_out">Sold Out</option>
              </select>

              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            </div>
          </div>
        </div>

        {/* Error */}
        {error && hasBatches && (
          <div
            role="alert"
            className="m-5 rounded-xl border border-destructive/20 bg-destructive/5 p-4 text-sm text-destructive"
          >
            {error}
          </div>
        )}

        {/* Loading */}
        {isLoading ? (
          <div className="space-y-4 p-5">
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="h-16 animate-pulse rounded-lg bg-muted"
              />
            ))}
          </div>
        ) : error && !hasBatches ? (
          <ErrorState message={error} onRetry={onRetry} />
        ) : filteredBatches.length === 0 ? (
          <EmptyState hasFilter={hasFilter} />
        ) : (
          <>
            {/* Desktop Table */}
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full text-left text-sm">
                <thead className="bg-muted/40 text-xs text-muted-foreground">
                  <tr>
                    <th className="px-5 py-4 font-medium">
                      Crop / Batch
                    </th>
                    <th className="px-5 py-4 font-medium">
                      Sold / Available
                    </th>
                    <th className="px-5 py-4 font-medium">
                      Price
                    </th>
                    <th className="px-5 py-4 font-medium">
                      Harvest Date
                    </th>
                    <th className="px-5 py-4 font-medium">
                      Status
                    </th>
                    <th className="px-5 py-4 text-right font-medium">
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {filteredBatches.map((batch) => (
                    <BatchRow
                      key={batch._id}
                      batch={batch}
                      onEdit={onEdit}
                      onDelete={onDelete}
                      onStatusChange={onStatusChange}
                      isUpdatingStatus={updatingStatusBatchId === batch._id}
                    />
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Cards */}
            <div className="grid gap-3 p-4 md:hidden">
              {filteredBatches.map((batch) => (
                <BatchCard
                  key={batch._id}
                  batch={batch}
                  onEdit={onEdit}
                  onDelete={onDelete}
                  onStatusChange={onStatusChange}
                  isUpdatingStatus={updatingStatusBatchId === batch._id}
                />
              ))}
            </div>

            <div className="border-t px-5 py-4 text-sm text-muted-foreground">
              Showing {filteredBatches.length} of {allBatches.length} batches
            </div>
          </>
        )}
      </section>
    </div>
  )
}
