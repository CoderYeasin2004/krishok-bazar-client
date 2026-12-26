"use client"

import * as React from "react"

import { UserOrdersManagement } from "./_components/user-orders-management"
import { fetchMyOrders } from "@/lib/api/order"
import type { UserOrder } from "@/lib/types/user-orders"

export default function UserOrdersPage() {
  const [orders, setOrders] = React.useState<UserOrder[] | null>(null)
  const [isLoading, setIsLoading] = React.useState(true)
  const [error, setError] = React.useState<string | null>(null)

  React.useEffect(() => {
    let cancelled = false

    async function load() {
      try {
        const data = await fetchMyOrders()
        if (!cancelled) {
          setOrders(data)
        }
      } catch (caughtError) {
        if (!cancelled) {
          setError(
            caughtError instanceof Error
              ? caughtError.message
              : "Unable to load orders."
          )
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
  }, [])

  return (
    <UserOrdersManagement orders={orders} isLoading={isLoading} error={error} />
  )
}
