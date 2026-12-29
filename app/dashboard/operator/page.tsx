"use client"

import * as React from "react"
import { useTranslation } from "@/components/language-provider"

import { getOperatorStats } from "@/lib/action/operator-stats"
import type { OperatorOverviewData } from "@/lib/types/operator"

import { OperatorOverview } from "./_components/operator-overview"

export default function OperatorDashboardPage() {
  const { t } = useTranslation()
  const [data, setData] = React.useState<OperatorOverviewData | null>(null)
  const [isLoading, setIsLoading] = React.useState(true)
  const [error, setError] = React.useState<string | null>(null)
  const requestRef = React.useRef(0)

  const fetchStats = React.useCallback(async () => {
    const requestId = ++requestRef.current

    try {
      const nextData = await getOperatorStats()

      if (requestId === requestRef.current) {
        setData(nextData)
        setError(null)
      }
    } catch (caughtError) {
      if (requestId === requestRef.current) {
        setData(null)
        setError(
            caughtError instanceof Error
              ? caughtError.message
              : t("dashboard.operator.loadError")
        )
      }
    } finally {
      if (requestId === requestRef.current) {
        setIsLoading(false)
      }
    }
  }, [])

  const loadStats = React.useCallback(async () => {
    setIsLoading(true)
    setError(null)
    await fetchStats()
  }, [fetchStats])

  React.useEffect(() => {
    const id = window.setTimeout(() => {
      void fetchStats()
    }, 0)

    return () => {
      window.clearTimeout(id)
      requestRef.current += 1
    }
  }, [fetchStats])

  return (
    <div className="relative isolate min-h-[calc(100svh-6.5rem)] bg-linear-to-b from-background via-background to-secondary/40">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-72 bg-[radial-gradient(60%_100%_at_50%_0%,var(--accent),transparent_75%)] opacity-70"
      />

      <div className="mx-auto flex w-full max-w-[86rem] flex-col gap-4 px-3 py-5 sm:px-5 lg:px-6 lg:py-8">
        <OperatorOverview
          data={data}
          isLoading={isLoading}
          error={error}
          onRetry={() => void loadStats()}
        />
      </div>
    </div>
  )
}
