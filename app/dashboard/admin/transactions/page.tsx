"use client"

import * as React from "react"

import { AdminTransactionsManagement } from "./_components/admin-transactions-management"
import { fetchAdminTransactions } from "@/lib/api/admin-transactions"
import type {
  AdminTransaction,
  TransactionStatus,
  TransactionStatusFilter,
} from "@/lib/types/admin-transactions"

export default function AdminTransactionsPage() {
  const [transactions, setTransactions] = React.useState<
    AdminTransaction[] | null
  >(null)
  const [isLoading, setIsLoading] = React.useState(true)
  const [error, setError] = React.useState<string | null>(null)
  const [statusFilter, setStatusFilter] = React.useState<TransactionStatusFilter>(
    "all"
  )
  const [totalValidRevenue, setTotalValidRevenue] = React.useState<
    number | null
  >(null)

  React.useEffect(() => {
    let cancelled = false

    async function load() {
      try {
        const response = await fetchAdminTransactions({
          status: statusFilter === "all" ? undefined : statusFilter,
        })

        if (!cancelled) {
          if (!Array.isArray(response.data)) {
            throw new Error(
              "Invalid server response: expected a list of transactions."
            )
          }

          const mappedTransactions = response.data.map(
            (payment): AdminTransaction => ({
              id: payment.tranId,
              transactionId: payment.tranId,
              buyerName: payment.buyerName ?? null,
              operatorName: payment.operatorName ?? null,
              cropName: payment.cropName ?? null,
              amount: payment.amount ?? null,
              paymentMethod: payment.cardType ?? null,
              status: payment.status as TransactionStatus,
              date: payment.createdAt ?? null,
            })
          )

          let totalValid = 0
          let validCount = 0
          for (const transaction of mappedTransactions) {
            if (
              transaction.status === "VALID" &&
              typeof transaction.amount === "number" &&
              Number.isFinite(transaction.amount)
            ) {
              totalValid += transaction.amount
              validCount += 1
            }
          }

          setTransactions(mappedTransactions)
          setTotalValidRevenue(validCount > 0 ? totalValid : null)
          setError(null)
        }
      } catch (caughtError) {
        if (!cancelled) {
          setError(
            caughtError instanceof Error
              ? caughtError.message
              : "Unable to load transactions."
          )
          setTransactions(null)
          setTotalValidRevenue(null)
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
  }, [statusFilter])

  return (
    <AdminTransactionsManagement
      transactions={transactions}
      isLoading={isLoading}
      error={error}
      totalValidRevenue={totalValidRevenue}
      statusFilter={statusFilter}
      onStatusFilterChange={setStatusFilter}
    />
  )
}
