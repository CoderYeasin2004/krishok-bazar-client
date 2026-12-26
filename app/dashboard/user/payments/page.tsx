"use client"

import * as React from "react"

import { UserPaymentsManagement } from "./_components/user-payments-management"
import { fetchMyPayments } from "@/lib/api/order"
import type { UserPayment } from "@/lib/types/user-payments"

export default function UserPaymentsPage() {
  const [payments, setPayments] = React.useState<UserPayment[] | null>(null)
  const [isLoading, setIsLoading] = React.useState(true)
  const [error, setError] = React.useState<string | null>(null)

  React.useEffect(() => {
    let cancelled = false

    async function load() {
      try {
        const data = await fetchMyPayments()
        if (!cancelled) {
          setPayments(data)
        }
      } catch (caughtError) {
        if (!cancelled) {
          setError(
            caughtError instanceof Error
              ? caughtError.message
              : "Unable to load payments."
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
    <UserPaymentsManagement
      payments={payments}
      isLoading={isLoading}
      error={error}
    />
  )
}
