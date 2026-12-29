"use client"

import * as React from "react"
import { useTranslation } from "@/components/language-provider"

import { UserOverview } from "./_components/user-overview"
import { fetchMyOrders } from "@/lib/api/order"
import { fetchMyPayments } from "@/lib/api/order"
import type { UserOrder } from "@/lib/types/user-orders"
import type { UserPayment } from "@/lib/types/user-payments"

export default function UserDashboardPage() {
  const { t } = useTranslation()
  const [orders, setOrders] = React.useState<UserOrder[] | null>(null)
  const [payments, setPayments] = React.useState<UserPayment[] | null>(null)
  const [isLoading, setIsLoading] = React.useState(true)
  const [error, setError] = React.useState<string | null>(null)

  React.useEffect(() => {
    let cancelled = false

    async function load() {
      try {
        const [ordersData, paymentsData] = await Promise.all([
          fetchMyOrders(),
          fetchMyPayments(),
        ])

        if (!cancelled) {
          setOrders(ordersData)
          setPayments(paymentsData)
          setError(null)
        }
      } catch (caughtError) {
        if (!cancelled) {
          setError(
            caughtError instanceof Error
              ? caughtError.message
              : t("dashboard.user.loadError")
          )
          setOrders(null)
          setPayments(null)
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

  const stats = {
    totalOrders: orders?.length ?? null,
    activeOrders:
      orders?.filter(
        (o) => o.status === "confirmed" || o.status === "dispatched"
      ).length ?? null,
    totalKgPurchased:
      orders?.reduce((sum, o) => {
        if (
          o.paymentStatus === "paid" &&
          ["confirmed", "dispatched", "delivered"].includes(o.status)
        ) {
          return sum + (o.quantityKg ?? 0)
        }
        return sum
      }, 0) ?? null,
    totalSpent:
      payments?.reduce((sum, p) => {
        if (p.status === "VALID") {
          return sum + (p.amount ?? 0)
        }
        return sum
      }, 0) ?? null,
  }

  return <UserOverview data={{ stats }} isLoading={isLoading} error={error} />
}
