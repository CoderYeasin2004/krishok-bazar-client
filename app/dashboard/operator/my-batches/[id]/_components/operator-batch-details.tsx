"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  ArrowLeft,
  BadgeCheck,
  CalendarDays,
  Leaf,
  Loader2,
  MapPin,
  Package,
  Pencil,
  Phone,
  RotateCcw,
  ShoppingBasket,
  Trash2,
  TriangleAlert,
  Truck,
  UserRound,
  Wallet,
  Weight,
  Wheat,
  XCircle,
  type LucideIcon,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/toast"
import {
  getActiveOperatorCrops,
  getOperatorBatchById,
  getOperatorBatchOrders,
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
  OperatorBatchDetailsProps,
  OperatorBatchOrder,
  OperatorBatchOrders,
} from "@/lib/types/operator-my-batches"

import { BatchCancelDialog } from "../../_components/batch-cancel-dialog"
import { BatchDeleteDialog } from "../../_components/batch-delete-dialog"
import { BatchEditDialog } from "../../_components/batch-edit-dialog"
import {
  formatBatchDate,
  formatBatchDateTime,
  formatBatchPrice,
  formatOrderStatusLabel,
  getOperatorBatchDisplayStatus,
  getOperatorBatchStatusSuccessDescription,
  getOperatorOrderStatusStyles,
  getOperatorPaymentStatusStyles,
  operatorBatchStatusLabels,
  operatorBatchStatusStyles,
  operatorBatchStatusSuccessTitles,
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

function StatusPill({
  label,
  toneClass,
}: {
  label: string
  toneClass: string
}) {
  return (
    <span
      className={`inline-flex w-fit items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${toneClass}`}
    >
      <span className="size-1.5 rounded-full bg-current" />
      {label}
    </span>
  )
}

function OrderSummaryCard({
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
        <p className="mt-1 truncate text-lg font-semibold">{value}</p>
      </div>
    </div>
  )
}

function OrdersSkeleton() {
  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="h-20 animate-pulse rounded-xl bg-muted"
          />
        ))}
      </div>

      <div className="space-y-3">
        {Array.from({ length: 3 }).map((_, index) => (
          <div
            key={index}
            className="h-20 animate-pulse rounded-xl bg-muted"
          />
        ))}
      </div>
    </div>
  )
}

function OrderItems({ orders }: { orders: OperatorBatchOrder[] }) {
  return (
    <>
      <div className="hidden overflow-hidden rounded-xl border lg:block">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b bg-muted/40 text-xs uppercase tracking-wide text-muted-foreground">
              <tr>
                <th className="px-4 py-3 font-medium">Buyer</th>
                <th className="px-4 py-3 font-medium">Delivery</th>
                <th className="px-4 py-3 font-medium">Quantity</th>
                <th className="px-4 py-3 font-medium">Amount</th>
                <th className="px-4 py-3 font-medium">Order Status</th>
                <th className="px-4 py-3 font-medium">Payment</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order, index) => (
                <tr
                  key={`${order._id || "order"}-${index}`}
                  className="border-b transition-colors last:border-0 hover:bg-muted/30"
                >
                  <td className="px-4 py-4 align-top">
                    <p className="font-medium">{order.buyerName || "—"}</p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {order.buyerPhone || "—"}
                    </p>
                  </td>

                  <td className="max-w-64 px-4 py-4 align-top">
                    <p className="break-words">
                      {order.deliveryAddress || "—"}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {order.district || "—"}
                    </p>
                  </td>

                  <td className="whitespace-nowrap px-4 py-4 align-top font-medium">
                    {order.quantity.toLocaleString("en-BD")} kg
                  </td>

                  <td className="whitespace-nowrap px-4 py-4 align-top font-medium">
                    {formatBatchPrice(order.amount)}
                  </td>

                  <td className="px-4 py-4 align-top">
                    <StatusPill
                      label={formatOrderStatusLabel(order.orderStatus)}
                      toneClass={getOperatorOrderStatusStyles(
                        order.orderStatus
                      )}
                    />
                  </td>

                  <td className="px-4 py-4 align-top">
                    <StatusPill
                      label={formatOrderStatusLabel(order.paymentStatus)}
                      toneClass={getOperatorPaymentStatusStyles(
                        order.paymentStatus
                      )}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="space-y-3 lg:hidden">
        {orders.map((order, index) => (
          <article
            key={`${order._id || "order"}-${index}`}
            className="rounded-xl border bg-card p-4"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="break-words font-semibold">
                  {order.buyerName || "—"}
                </p>
                <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
                  <Phone className="size-3.5 shrink-0" />
                  {order.buyerPhone || "—"}
                </p>
              </div>

              <p className="whitespace-nowrap text-sm font-semibold">
                {formatBatchPrice(order.amount)}
              </p>
            </div>

            <div className="mt-3 flex flex-wrap gap-2">
              <StatusPill
                label={`Order: ${formatOrderStatusLabel(order.orderStatus)}`}
                toneClass={getOperatorOrderStatusStyles(order.orderStatus)}
              />
              <StatusPill
                label={`Payment: ${formatOrderStatusLabel(
                  order.paymentStatus
                )}`}
                toneClass={getOperatorPaymentStatusStyles(
                  order.paymentStatus
                )}
              />
            </div>

            <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
              <div className="sm:col-span-2">
                <dt className="text-xs text-muted-foreground">
                  Delivery Address
                </dt>
                <dd className="mt-0.5 flex items-start gap-1.5 break-words">
                  <MapPin className="mt-0.5 size-3.5 shrink-0 text-muted-foreground" />
                  {order.deliveryAddress || "—"}
                </dd>
              </div>

              <div>
                <dt className="text-xs text-muted-foreground">District</dt>
                <dd className="mt-0.5 break-words">
                  {order.district || "—"}
                </dd>
              </div>

              <div>
                <dt className="text-xs text-muted-foreground">Quantity</dt>
                <dd className="mt-0.5 font-medium">
                  {order.quantity.toLocaleString("en-BD")} kg
                </dd>
              </div>
            </dl>
          </article>
        ))}
      </div>
    </>
  )
}

function OperatorBatchDetails({ batchId }: OperatorBatchDetailsProps) {
  const router = useRouter()
  const [batch, setBatch] = React.useState<OperatorBatch | null>(null)
  const [isLoading, setIsLoading] = React.useState(true)
  const [error, setError] = React.useState<string | null>(null)
  const requestRef = React.useRef(0)

  const [ordersData, setOrdersData] =
    React.useState<OperatorBatchOrders | null>(null)
  const [isLoadingOrders, setIsLoadingOrders] = React.useState(true)
  const [ordersError, setOrdersError] = React.useState<string | null>(null)
  const ordersRequestRef = React.useRef(0)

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
  const [isUpdatingStatus, setIsUpdatingStatus] = React.useState(false)
  const [isCancelOpen, setIsCancelOpen] = React.useState(false)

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

  const loadOrders = React.useCallback(async () => {
    const requestId = ++ordersRequestRef.current

    setIsLoadingOrders(true)
    setOrdersError(null)

    try {
      const nextOrdersData = await getOperatorBatchOrders(batchId)

      if (requestId === ordersRequestRef.current) {
        setOrdersData(nextOrdersData)
      }
    } catch (caughtError) {
      if (requestId === ordersRequestRef.current) {
        setOrdersError(
          caughtError instanceof Error
            ? caughtError.message
            : "Unable to load batch orders."
        )
        setOrdersData(null)
      }
    } finally {
      if (requestId === ordersRequestRef.current) {
        setIsLoadingOrders(false)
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
    const id = window.setTimeout(() => {
      void loadBatch()
      void loadOrders()
    }, 0)

    return () => {
      window.clearTimeout(id)
      requestRef.current += 1
      ordersRequestRef.current += 1
      cropsRequestRef.current += 1
    }
  }, [loadBatch, loadOrders])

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
    void loadOrders()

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

  async function performStatusUpdate(
    target: OperatorBatch,
    nextStatus: BatchStatusChangeAction
  ) {
    setIsUpdatingStatus(true)

    try {
      const updatedBatch = await updateOperatorBatchStatus(target, nextStatus)

      setBatch(updatedBatch)
      setError(null)
      void loadOrders()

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
      setIsUpdatingStatus(false)
    }
  }

  async function handleStatusChange(nextStatus: BatchStatusChangeAction) {
    if (!batch) {
      return
    }

    if (nextStatus === "cancelled") {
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

  async function handleConfirmCancel(target: OperatorBatch) {
    await performStatusUpdate(target, "cancelled")
  }

  const displayStatus = batch ? getOperatorBatchDisplayStatus(batch) : null
  const soldKg = batch ? Math.max(0, batch.totalKg - batch.availableKg) : 0

  function handleRetryLoad() {
    void loadBatch()
    void loadOrders()
  }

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

          {batch && displayStatus === "open" && (
            <>
              <Button
                type="button"
                onClick={() => void handleStatusChange("dispatched")}
                disabled={isUpdatingStatus}
                className="gap-2"
              >
                {isUpdatingStatus ? (
                  <Loader2 className="size-4 animate-spin" />
                ) : (
                  <Truck className="size-4" />
                )}
                Mark Dispatched
              </Button>

              <Button
                type="button"
                variant="destructive"
                onClick={() => void handleStatusChange("cancelled")}
                disabled={isUpdatingStatus}
                className="gap-2"
              >
                <XCircle className="size-4" />
                Cancel Batch
              </Button>
            </>
          )}

          {batch && displayStatus === "dispatched" && (
            <Button
              type="button"
              onClick={() => void handleStatusChange("delivered")}
              disabled={isUpdatingStatus}
              className="gap-2"
            >
              {isUpdatingStatus ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                <BadgeCheck className="size-4" />
              )}
              Mark Delivered
            </Button>
          )}

          {batch && (
            <>
              <Button
                type="button"
                variant="outline"
                onClick={() => handleEditBatch(batch)}
                disabled={isUpdatingStatus || batch.status !== "open"}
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
                disabled={isUpdatingStatus}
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
                onClick={handleRetryLoad}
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

      {!isLoading && !error && batch ? (
        <section className="overflow-hidden rounded-2xl border bg-card shadow-sm">
          <div className="flex flex-col gap-2 border-b p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div className="flex items-center gap-3">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <ShoppingBasket className="size-5" />
              </div>

              <div className="min-w-0">
                <h2 className="text-lg font-semibold">Batch Orders</h2>
                <p className="mt-0.5 text-sm text-muted-foreground">
                  Buyer orders and delivery status for this batch.
                </p>
              </div>
            </div>

            {ordersData && !isLoadingOrders && !ordersError ? (
              <span className="inline-flex w-fit items-center rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
                {ordersData.summary.totalOrders} order
                {ordersData.summary.totalOrders === 1 ? "" : "s"}
              </span>
            ) : null}
          </div>

          <div className="p-5 sm:p-6">
            {isLoadingOrders ? (
              <OrdersSkeleton />
            ) : ordersError ? (
              <div className="flex flex-col items-center justify-center rounded-xl border border-destructive/20 bg-destructive/5 px-5 py-10 text-center">
                <div className="mb-3 flex size-12 items-center justify-center rounded-xl bg-destructive/10 text-destructive">
                  <TriangleAlert className="size-5" />
                </div>

                <h3 className="text-sm font-semibold">
                  Unable to load batch orders
                </h3>
                <p className="mt-1 max-w-sm text-sm text-muted-foreground">
                  {ordersError}
                </p>

                <button
                  type="button"
                  onClick={() => void loadOrders()}
                  className="mt-4 inline-flex h-9 items-center justify-center gap-2 rounded-lg border px-4 text-sm font-medium transition-colors hover:bg-accent"
                >
                  <RotateCcw className="size-4" />
                  Try again
                </button>
              </div>
            ) : ordersData ? (
              <div className="space-y-5">
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  <OrderSummaryCard
                    label="Total Orders"
                    value={ordersData.summary.totalOrders.toLocaleString(
                      "en-BD"
                    )}
                    icon={ShoppingBasket}
                  />
                  <OrderSummaryCard
                    label="KG Sold"
                    value={`${ordersData.summary.kgSold.toLocaleString(
                      "en-BD"
                    )} kg`}
                    icon={Weight}
                  />
                  <OrderSummaryCard
                    label="KG Left"
                    value={`${ordersData.summary.kgLeft.toLocaleString(
                      "en-BD"
                    )} kg`}
                    icon={Package}
                  />
                  <OrderSummaryCard
                    label="Revenue"
                    value={formatBatchPrice(ordersData.summary.revenue)}
                    icon={Wallet}
                  />
                </div>

                {ordersData.orders.length === 0 ? (
                  <div className="flex flex-col items-center justify-center rounded-xl border border-dashed bg-muted/20 px-5 py-12 text-center">
                    <div className="mb-3 flex size-12 items-center justify-center rounded-xl bg-muted text-muted-foreground">
                      <ShoppingBasket className="size-5" />
                    </div>

                    <h3 className="text-sm font-semibold">No orders yet</h3>
                    <p className="mt-1 max-w-sm text-sm text-muted-foreground">
                      This batch has not received any orders. Orders will
                      appear here once buyers check out.
                    </p>
                  </div>
                ) : (
                  <OrderItems orders={ordersData.orders} />
                )}
              </div>
            ) : null}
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

      <BatchCancelDialog
        open={isCancelOpen}
        batch={batch}
        onOpenChange={setIsCancelOpen}
        onConfirm={handleConfirmCancel}
      />
    </div>
  )
}

export { OperatorBatchDetails }
