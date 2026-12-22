
"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import type { ElementType } from "react"
import {
  CalendarDays,
  ChevronDown,
  Eye,
  Filter,
  Leaf,
  Package,
  Pencil,
  Plus,
  Search,
  ShoppingBasket,
  Trash2,
  Truck,
  Wheat,
} from "lucide-react"

import { cn } from "@/lib/utils"
import type {
  OperatorBatch,
  OperatorBatchStatus,
  OperatorMyBatchesProps,
} from "@/lib/types/operator-my-batches"

const statusStyles: Record<OperatorBatchStatus, string> = {
  open: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
  dispatched: "bg-blue-500/10 text-blue-700 dark:text-blue-400",
  delivered: "bg-violet-500/10 text-violet-700 dark:text-violet-400",
  cancelled: "bg-red-500/10 text-red-700 dark:text-red-400",
}


const inputClass =
  "h-10 w-full rounded-lg border border-input bg-background px-3 text-sm outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/15"

function formatDate(date: string) {
  if (!date) return "—"

  const parsedDate = new Date(date)

  if (Number.isNaN(parsedDate.getTime())) return "—"

  return parsedDate.toLocaleDateString("en-BD", {
    day: "numeric",
    month: "short",
    year: "numeric",
  })
}

function formatPrice(price: number) {
  return `৳${price.toLocaleString("en-BD")}`
}

function StatusBadge({
  status,
}: {
  status: OperatorBatchStatus
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold capitalize",
        statusStyles[status],
      )}
    >
      <span className="size-1.5 rounded-full bg-current" />
      {status}
    </span>
  )
}

function BatchImage({
  batch,
}: {
  batch: OperatorBatch
}) {
  return (
    <div className="flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-primary/10">
      {batch.image ? (
        <img
          src={batch.image}
          alt={batch.cropName}
          className="size-full object-cover"
        />
      ) : (
        <Leaf className="size-5 text-primary" />
      )}
    </div>
  )
}

function SummaryCard({
  title,
  value,
  description,
  icon: Icon,
}: {
  title: string
  value: number
  description: string
  icon: ElementType
}) {
  return (
    <div className="rounded-2xl border bg-card p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">{title}</p>

        <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <Icon className="size-5" />
        </div>
      </div>

      <p className="mt-4 text-2xl font-bold tracking-tight">
        {value.toLocaleString("en-BD")}
      </p>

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
  onDelete?: (batchId: string) => void
}) {
  return (
    <div className="flex items-center justify-end gap-1">
      <Link
        href={`/dashboard/operator/my-batches/${batch._id}`}
        title="View Orders"
        className="inline-flex size-9 items-center justify-center rounded-lg transition-colors hover:bg-accent"
      >
        <Eye className="size-4" />
        <span className="sr-only">View Orders</span>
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
        onClick={() => onDelete?.(batch._id)}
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
}: {
  batch: OperatorBatch
  onEdit?: (batch: OperatorBatch) => void
  onDelete?: (batchId: string) => void
  onStatusChange?: (
    batchId: string,
    status: OperatorBatchStatus,
  ) => void
}) {
  const isSoldOut = batch.availableKg <= 0

  return (
    <tr className="border-b last:border-0 transition-colors hover:bg-muted/30">
      <td className="px-5 py-4">
        <div className="flex min-w-56 items-center gap-3">
          <BatchImage batch={batch} />

          <div className="min-w-0">
            <p className="font-medium">{batch.cropName}</p>
            <p className="mt-1 max-w-52 truncate text-xs text-muted-foreground">
              {batch.title}
            </p>
          </div>
        </div>
      </td>

      <td className="whitespace-nowrap px-5 py-4">
        <p className="font-medium">
          {(batch.totalKg - batch.availableKg).toLocaleString("en-BD")} kg sold
        </p>

        <p className="mt-1 text-xs text-muted-foreground">
          {batch.availableKg.toLocaleString("en-BD")} kg left
        </p>
      </td>

      <td className="whitespace-nowrap px-5 py-4 font-medium">
        {formatPrice(batch.pricePerKg)}
        <span className="text-xs font-normal text-muted-foreground">
          {" "}/ kg
        </span>
      </td>

      <td className="whitespace-nowrap px-5 py-4 text-sm text-muted-foreground">
        {formatDate(batch.harvestDate)}
      </td>

      <td className="px-5 py-4">
        <div className="flex flex-col items-start gap-2">
          {isSoldOut ? (
            <span className="rounded-full bg-orange-500/10 px-3 py-1 text-xs font-semibold text-orange-700 dark:text-orange-400">
              Sold Out
            </span>
          ) : (
            <StatusBadge status={batch.status} />
          )}

          {onStatusChange && !isSoldOut && (
            <>
              {batch.status === "open" && (
                <div className="flex flex-wrap gap-1">
                  <button
                    type="button"
                    onClick={() =>
                      onStatusChange(batch._id, "dispatched")
                    }
                    className="text-xs font-medium text-blue-600 hover:underline"
                  >
                    Mark Dispatched
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      onStatusChange(batch._id, "cancelled")
                    }
                    className="text-xs font-medium text-destructive hover:underline"
                  >
                    Cancel
                  </button>
                </div>
              )}

              {batch.status === "dispatched" && (
                <button
                  type="button"
                  onClick={() =>
                    onStatusChange(batch._id, "delivered")
                  }
                  className="text-xs font-medium text-violet-600 hover:underline"
                >
                  Mark Delivered
                </button>
              )}
            </>
          )}
        </div>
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
}: {
  batch: OperatorBatch
}) {
  const isSoldOut = batch.availableKg <= 0
  const soldKg = batch.totalKg - batch.availableKg

  return (
    <div className="rounded-xl border bg-card p-4">
      <div className="flex items-start gap-3">
        <BatchImage batch={batch} />

        <div className="min-w-0 flex-1">
          <p className="font-semibold">{batch.cropName}</p>

          <p className="mt-1 truncate text-xs text-muted-foreground">
            {batch.title}
          </p>

          <div className="mt-2">
            {isSoldOut ? (
              <span className="rounded-full bg-orange-500/10 px-3 py-1 text-xs font-semibold text-orange-700 dark:text-orange-400">
                Sold Out
              </span>
            ) : (
              <StatusBadge status={batch.status} />
            )}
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
            {formatPrice(batch.pricePerKg)}
          </p>
        </div>

        <div>
          <p className="text-xs text-muted-foreground">Harvest Date</p>
          <p className="mt-1 text-sm font-medium">
            {formatDate(batch.harvestDate)}
          </p>
        </div>

        <div className="col-span-2">
          <p className="text-xs text-muted-foreground">District</p>
          <p className="mt-1 text-sm font-medium">{batch.district}</p>
        </div>
      </div>

      <Link
        href={`/dashboard/operator/my-batches/${batch._id}`}
        className="mt-3 flex h-10 w-full items-center justify-center gap-2 rounded-lg border text-sm font-medium transition-colors hover:bg-accent"
      >
        <Eye className="size-4" />
        View Orders
      </Link>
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

export function OperatorMyBatches({
  batches = [],
  isLoading = false,
  error = null,
  onEdit,
  onDelete,
  onStatusChange,
}: OperatorMyBatchesProps) {
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")

  const filteredBatches = useMemo(() => {
    const query = search.trim().toLowerCase()

    return batches.filter((batch) => {
      const matchesSearch =
        batch.cropName.toLowerCase().includes(query) ||
        batch.title.toLowerCase().includes(query) ||
        batch.district.toLowerCase().includes(query)

      const matchesStatus =
        statusFilter === "all" ||
        (statusFilter === "sold_out"
          ? batch.availableKg <= 0
          : batch.status === statusFilter)

      return matchesSearch && matchesStatus
    })
  }, [batches, search, statusFilter])

  const openCount = batches.filter(
    (batch) => batch.status === "open" && batch.availableKg > 0,
  ).length

  const dispatchedCount = batches.filter(
    (batch) => batch.status === "dispatched",
  ).length

  const deliveredCount = batches.filter(
    (batch) => batch.status === "delivered",
  ).length

  const hasFilter = search.trim() !== "" || statusFilter !== "all"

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
          value={batches.length}
          icon={Package}
          description="All created batches"
        />

        <SummaryCard
          title="Open Batches"
          value={openCount}
          icon={ShoppingBasket}
          description="Available for pre-orders"
        />

        <SummaryCard
          title="Dispatched"
          value={dispatchedCount}
          icon={Truck}
          description="Currently dispatched"
        />

        <SummaryCard
          title="Delivered"
          value={deliveredCount}
          icon={CalendarDays}
          description="Successfully delivered"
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
                onChange={(event) => setStatusFilter(event.target.value)}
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
                <option value="sold_out">Sold Out</option>
              </select>

              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            </div>
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="m-5 rounded-xl border border-destructive/20 bg-destructive/5 p-4 text-sm text-destructive">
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
                />
              ))}
            </div>

            <div className="border-t px-5 py-4 text-sm text-muted-foreground">
              Showing {filteredBatches.length} of {batches.length} batches
            </div>
          </>
        )}
      </section>
    </div>
  )
}
