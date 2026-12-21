"use client"

import * as React from "react"
import { Layers, SearchX, TriangleAlert } from "lucide-react"
import { motion } from "motion/react"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import type {
  AdminBatchesManagementProps,
  BatchStatusFilter as BatchStatusFilterValue,
} from "@/lib/types/admin-batches"

import { BatchStatusFilter } from "./batch-status-filter"
import { BatchesTable } from "./batches-table"

const easeOut: [number, number, number, number] = [0.22, 1, 0.36, 1]

function AdminBatchesManagement({
  batches = null,
  isLoading = false,
  error = null,
}: AdminBatchesManagementProps) {
  const [statusFilter, setStatusFilter] =
    React.useState<BatchStatusFilterValue>("all")

  const allBatches = React.useMemo(() => batches ?? [], [batches])

  const filteredBatches = React.useMemo(() => {
    if (statusFilter === "all") {
      return allBatches
    }

    return allBatches.filter((batch) => batch.status === statusFilter)
  }, [allBatches, statusFilter])

  const hasBatches = allBatches.length > 0
  const hasActiveFilter = statusFilter !== "all"
  const showErrorBanner = Boolean(error) && hasBatches

  return (
    <div className="flex flex-col gap-6">
      <motion.header
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: easeOut }}
        className="flex flex-col gap-1.5"
      >
        <p className="text-xs font-semibold tracking-[0.18em] text-primary/70 uppercase">
          Admin Console
        </p>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          All Batches
        </h1>
        <p className="max-w-2xl text-sm text-muted-foreground">
          Review every harvest batch across Krishok Bazar.
        </p>
      </motion.header>

      {showErrorBanner ? (
        <div
          role="alert"
          className="rounded-2xl border border-destructive/20 bg-destructive/5 px-4 py-3 text-sm text-destructive"
        >
          {error}
        </div>
      ) : null}

      <motion.section
        aria-label="Batches list"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: easeOut, delay: 0.08 }}
      >
        <Card className="gap-0 rounded-2xl border-0 pt-0 shadow-sm ring-1 shadow-primary/5 ring-border/70 [--card-spacing:0]">
          <div className="border-b border-border/70 p-4">
            <BatchStatusFilter
              statusFilter={statusFilter}
              onStatusFilterChange={setStatusFilter}
            />
          </div>

          {!isLoading && hasBatches ? (
            <div className="flex items-center justify-between gap-2 border-b border-border/70 bg-muted/20 px-4 py-2.5 text-xs text-muted-foreground">
              <span aria-live="polite">
                {filteredBatches.length === allBatches.length
                  ? `${allBatches.length} ${allBatches.length === 1 ? "batch" : "batches"}`
                  : `Showing ${filteredBatches.length} of ${allBatches.length} batches`}
              </span>
            </div>
          ) : null}

          {isLoading ? (
            <BatchesTable batches={[]} isLoading />
          ) : error && !hasBatches ? (
            <div className="p-4 sm:p-6">
              <Empty className="border border-dashed border-destructive/30 bg-destructive/5 py-12">
                <EmptyHeader>
                  <EmptyMedia
                    variant="icon"
                    className="size-11 rounded-xl bg-destructive/10 text-destructive ring-1 ring-destructive/10 [&_svg:not([class*='size-'])]:size-5"
                  >
                    <TriangleAlert aria-hidden="true" />
                  </EmptyMedia>
                  <EmptyTitle className="text-sm font-semibold">
                    Unable to load batches
                  </EmptyTitle>
                  <EmptyDescription>{error}</EmptyDescription>
                </EmptyHeader>
              </Empty>
            </div>
          ) : hasBatches && filteredBatches.length > 0 ? (
            <BatchesTable batches={filteredBatches} />
          ) : hasBatches && hasActiveFilter ? (
            <div className="p-4 sm:p-6">
              <Empty className="border border-dashed border-border/80 bg-muted/20 py-12">
                <EmptyHeader>
                  <EmptyMedia
                    variant="icon"
                    className="size-11 rounded-xl bg-primary/10 text-primary ring-1 ring-primary/10 [&_svg:not([class*='size-'])]:size-5"
                  >
                    <SearchX aria-hidden="true" />
                  </EmptyMedia>
                  <EmptyTitle className="text-sm font-semibold">
                    No batches match this status
                  </EmptyTitle>
                  <EmptyDescription>
                    Try selecting a different status filter.
                  </EmptyDescription>
                </EmptyHeader>
                <EmptyContent>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => setStatusFilter("all")}
                    className="rounded-lg"
                  >
                    Clear filter
                  </Button>
                </EmptyContent>
              </Empty>
            </div>
          ) : (
            <div className="p-4 sm:p-6">
              <Empty className="border border-dashed border-border/80 bg-muted/20 py-12">
                <EmptyHeader>
                  <EmptyMedia
                    variant="icon"
                    className="size-11 rounded-xl bg-primary/10 text-primary ring-1 ring-primary/10 [&_svg:not([class*='size-'])]:size-5"
                  >
                    <Layers aria-hidden="true" />
                  </EmptyMedia>
                  <EmptyTitle className="text-sm font-semibold">
                    No batches yet
                  </EmptyTitle>
                  <EmptyDescription>
                    Harvest batches created by operators will appear here once
                    the batches API is connected.
                  </EmptyDescription>
                </EmptyHeader>
              </Empty>
            </div>
          )}
        </Card>
      </motion.section>
    </div>
  )
}

export { AdminBatchesManagement }
export type { AdminBatchesManagementProps }
