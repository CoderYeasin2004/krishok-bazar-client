"use client"

import * as React from "react"
import { SearchX, ShoppingBag, TriangleAlert } from "lucide-react"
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
  OrderStatusFilter as OrderStatusFilterValue,
  UserOrdersManagementProps,
} from "@/lib/types/user-orders"

import { OrderStatusFilter } from "./order-status-filter"
import { OrdersTable } from "./orders-table"

const easeOut: [number, number, number, number] = [0.22, 1, 0.36, 1]

function UserOrdersManagement({
  orders = null,
  isLoading = false,
  error = null,
}: UserOrdersManagementProps) {
  const [statusFilter, setStatusFilter] =
    React.useState<OrderStatusFilterValue>("all")

  const allOrders = React.useMemo(() => orders ?? [], [orders])

  const filteredOrders = React.useMemo(() => {
    if (statusFilter === "all") {
      return allOrders
    }

    return allOrders.filter((order) => order.status === statusFilter)
  }, [allOrders, statusFilter])

  const hasOrders = allOrders.length > 0
  const hasActiveFilter = statusFilter !== "all"
  const showErrorBanner = Boolean(error) && hasOrders

  return (
    <div className="flex flex-col gap-6">
      <motion.header
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: easeOut }}
        className="flex flex-col gap-1.5"
      >
        <p className="text-xs font-semibold tracking-[0.18em] text-primary/70 uppercase">
          User Dashboard
        </p>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          My Orders
        </h1>
        <p className="max-w-2xl text-sm text-muted-foreground">
          Review your pre-orders and track their delivery and payment status.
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
        aria-label="Orders list"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: easeOut, delay: 0.08 }}
      >
        <Card className="gap-0 overflow-hidden rounded-2xl border-0 pt-0 shadow-sm ring-1 shadow-primary/5 ring-border/70 [--card-spacing:0]">
          <div className="border-b border-border/70 p-4">
            <OrderStatusFilter
              statusFilter={statusFilter}
              onStatusFilterChange={setStatusFilter}
            />
          </div>

          {!isLoading && hasOrders ? (
            <div className="flex items-center justify-between gap-2 border-b border-border/70 bg-muted/20 px-4 py-2.5 text-xs text-muted-foreground">
              <span aria-live="polite">
                {filteredOrders.length === allOrders.length
                  ? `${allOrders.length} ${allOrders.length === 1 ? "order" : "orders"}`
                  : `Showing ${filteredOrders.length} of ${allOrders.length} orders`}
              </span>
            </div>
          ) : null}

          {isLoading ? (
            <OrdersTable orders={[]} isLoading />
          ) : error && !hasOrders ? (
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
                    Unable to load orders
                  </EmptyTitle>
                  <EmptyDescription>{error}</EmptyDescription>
                </EmptyHeader>
              </Empty>
            </div>
          ) : hasOrders && filteredOrders.length > 0 ? (
            <OrdersTable orders={filteredOrders} />
          ) : hasOrders && hasActiveFilter ? (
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
                    No orders match this status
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
                    <ShoppingBag aria-hidden="true" />
                  </EmptyMedia>
                  <EmptyTitle className="text-sm font-semibold">
                    No orders yet
                  </EmptyTitle>
                  <EmptyDescription>
                    Orders you place for fresh harvests will appear here.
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

export { UserOrdersManagement }
