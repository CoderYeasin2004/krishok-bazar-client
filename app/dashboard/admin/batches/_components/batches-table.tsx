"use client"

import {
  BadgeCheck,
  CircleX,
  Layers,
  PackageOpen,
  Truck,
  type LucideIcon,
} from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import type {
  AdminBatch,
  BatchesTableProps,
  BatchStatus,
} from "@/lib/types/admin-batches"

import { batchStatusLabels } from "./batch-options"

const harvestDateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
})

const kgFormatter = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 1,
})

const statusConfig: Record<
  BatchStatus,
  { className: string; icon: LucideIcon }
> = {
  open: {
    className: "border-primary/20 bg-primary/10 text-primary",
    icon: PackageOpen,
  },
  dispatched: {
    className: "border-sky-500/20 bg-sky-500/10 text-sky-700 dark:text-sky-300",
    icon: Truck,
  },
  delivered: {
    className:
      "border-emerald-500/20 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
    icon: BadgeCheck,
  },
  cancelled: {
    className: "border-destructive/20 bg-destructive/10 text-destructive",
    icon: CircleX,
  },
}

function formatHarvestDate(value?: string | null) {
  if (!value) {
    return "—"
  }

  const date = new Date(value)

  if (Number.isNaN(date.getTime())) {
    return "—"
  }

  return harvestDateFormatter.format(date)
}

function formatKgAmount(value: number | null | undefined) {
  if (value === null || value === undefined || Number.isNaN(value)) {
    return "—"
  }

  return kgFormatter.format(value)
}

function formatSoldTotal(batch: AdminBatch) {
  if (batch.soldKg === null && batch.totalKg === null) {
    return "—"
  }

  return `${formatKgAmount(batch.soldKg)} / ${formatKgAmount(batch.totalKg)} kg`
}

function BatchImage({ batch }: { batch: AdminBatch }) {
  return (
    <Avatar className="size-12 rounded-xl after:rounded-xl">
      {batch.imageUrl ? (
        <AvatarImage
          src={batch.imageUrl}
          alt={batch.title || "Batch image"}
          className="rounded-xl object-cover"
        />
      ) : null}
      <AvatarFallback className="rounded-xl bg-primary/10 text-primary">
        <Layers className="size-5" aria-hidden="true" />
      </AvatarFallback>
    </Avatar>
  )
}

function StatusBadge({ status }: { status: BatchStatus }) {
  const config = statusConfig[status]
  const Icon = config.icon

  return (
    <Badge
      variant="outline"
      className={`gap-1 px-2 py-0.5 font-medium [&>svg]:size-3.5 ${config.className}`}
    >
      <Icon aria-hidden="true" />
      {batchStatusLabels[status]}
    </Badge>
  )
}

function BatchesTableSkeleton() {
  return (
    <>
      <div className="hidden md:block">
        <Table className="min-w-[920px]">
          <TableHeader className="bg-muted/30">
            <TableRow className="hover:bg-transparent">
              {[
                "Batch Image",
                "Title",
                "Operator",
                "Crop",
                "Harvest Date",
                "Sold/Total KG",
                "Status",
              ].map((heading) => (
                <TableHead
                  key={heading}
                  className="h-11 px-4 text-xs font-semibold tracking-wide text-muted-foreground uppercase"
                >
                  {heading}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {Array.from({ length: 5 }).map((_, index) => (
              <TableRow key={index} className="hover:bg-transparent">
                <TableCell className="px-4 py-3">
                  <Skeleton className="size-12 rounded-xl" />
                </TableCell>
                <TableCell className="px-4 py-3">
                  <Skeleton className="h-4 w-36 rounded-md" />
                </TableCell>
                <TableCell className="px-4 py-3">
                  <Skeleton className="h-4 w-24 rounded-md" />
                </TableCell>
                <TableCell className="px-4 py-3">
                  <Skeleton className="h-4 w-20 rounded-md" />
                </TableCell>
                <TableCell className="px-4 py-3">
                  <Skeleton className="h-4 w-24 rounded-md" />
                </TableCell>
                <TableCell className="px-4 py-3">
                  <Skeleton className="h-4 w-24 rounded-md" />
                </TableCell>
                <TableCell className="px-4 py-3">
                  <Skeleton className="h-5 w-24 rounded-full" />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <div className="flex flex-col gap-3 p-4 md:hidden">
        {Array.from({ length: 3 }).map((_, index) => (
          <div
            key={index}
            className="flex flex-col gap-3 rounded-xl border border-border/70 bg-background/60 p-3.5"
          >
            <div className="flex items-center gap-3">
              <Skeleton className="size-12 rounded-xl" />
              <div className="flex flex-1 flex-col gap-1.5">
                <Skeleton className="h-4 w-32 rounded-md" />
                <Skeleton className="h-5 w-24 rounded-full" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <Skeleton className="h-8 rounded-lg" />
              <Skeleton className="h-8 rounded-lg" />
            </div>
          </div>
        ))}
      </div>
    </>
  )
}

function BatchesTable({ batches, isLoading = false }: BatchesTableProps) {
  if (isLoading) {
    return <BatchesTableSkeleton />
  }

  return (
    <>
      <div className="hidden md:block">
        <Table className="min-w-[920px]">
          <TableHeader className="bg-muted/30">
            <TableRow className="hover:bg-transparent">
              <TableHead className="h-11 w-24 px-4 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                Batch Image
              </TableHead>
              <TableHead className="h-11 px-4 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                Title
              </TableHead>
              <TableHead className="h-11 px-4 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                Operator
              </TableHead>
              <TableHead className="h-11 px-4 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                Crop
              </TableHead>
              <TableHead className="h-11 px-4 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                Harvest Date
              </TableHead>
              <TableHead className="h-11 px-4 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                Sold/Total KG
              </TableHead>
              <TableHead className="h-11 px-4 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                Status
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {batches.map((batch) => (
              <TableRow
                key={batch.id}
                className="transition-colors hover:bg-primary/[0.03]"
              >
                <TableCell className="px-4 py-3">
                  <BatchImage batch={batch} />
                </TableCell>
                <TableCell className="px-4 py-3">
                  <span
                    className="block max-w-[240px] truncate font-medium text-foreground"
                    title={batch.title}
                  >
                    {batch.title || "Untitled batch"}
                  </span>
                </TableCell>
                <TableCell className="px-4 py-3">
                  <span
                    className="block max-w-[180px] truncate text-muted-foreground"
                    title={batch.operatorName ?? undefined}
                  >
                    {batch.operatorName?.trim() || "—"}
                  </span>
                </TableCell>
                <TableCell className="px-4 py-3">
                  <span
                    className="block max-w-[160px] truncate text-muted-foreground"
                    title={batch.cropName ?? undefined}
                  >
                    {batch.cropName?.trim() || "—"}
                  </span>
                </TableCell>
                <TableCell className="px-4 py-3 text-muted-foreground tabular-nums">
                  {formatHarvestDate(batch.harvestDate)}
                </TableCell>
                <TableCell className="px-4 py-3 font-medium text-foreground tabular-nums">
                  {formatSoldTotal(batch)}
                </TableCell>
                <TableCell className="px-4 py-3">
                  <StatusBadge status={batch.status} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <div className="flex flex-col gap-3 p-4 md:hidden">
        {batches.map((batch) => (
          <article
            key={batch.id}
            className="rounded-xl border border-border/70 bg-background/60 p-3.5 shadow-xs"
          >
            <div className="flex items-start gap-3">
              <BatchImage batch={batch} />
              <div className="min-w-0 flex-1">
                <p
                  className="truncate text-sm font-semibold text-foreground"
                  title={batch.title}
                >
                  {batch.title || "Untitled batch"}
                </p>
                <div className="mt-2">
                  <StatusBadge status={batch.status} />
                </div>
              </div>
            </div>

            <dl className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2 border-t border-border/60 pt-3 text-xs">
              <div className="min-w-0">
                <dt className="text-muted-foreground">Operator</dt>
                <dd className="mt-0.5 truncate font-medium text-foreground">
                  {batch.operatorName?.trim() || "—"}
                </dd>
              </div>
              <div className="min-w-0">
                <dt className="text-muted-foreground">Crop</dt>
                <dd className="mt-0.5 truncate font-medium text-foreground">
                  {batch.cropName?.trim() || "—"}
                </dd>
              </div>
              <div className="min-w-0">
                <dt className="text-muted-foreground">Harvest Date</dt>
                <dd className="mt-0.5 font-medium text-foreground tabular-nums">
                  {formatHarvestDate(batch.harvestDate)}
                </dd>
              </div>
              <div className="min-w-0">
                <dt className="text-muted-foreground">Sold/Total KG</dt>
                <dd className="mt-0.5 font-medium text-foreground tabular-nums">
                  {formatSoldTotal(batch)}
                </dd>
              </div>
            </dl>
          </article>
        ))}
      </div>
    </>
  )
}

export { BatchesTable }
