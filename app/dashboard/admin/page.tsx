"use client"

import * as React from "react"
import { useTranslation } from "@/components/language-provider"

import { AdminOverview } from "./_components/admin-overview"
import { fetchAdminStats } from "@/lib/api/admin-stats"
import type { AdminOverviewData } from "@/lib/types/admin"

export default function AdminDashboardPage() {
  const { t } = useTranslation()
  const [data, setData] = React.useState<AdminOverviewData | null>(null)
  const [isLoading, setIsLoading] = React.useState(true)
  const [error, setError] = React.useState<string | null>(null)

  React.useEffect(() => {
    let cancelled = false

    async function load() {
      try {
        const statsData = await fetchAdminStats()

        if (!cancelled) {
          setData(statsData)
          setError(null)
        }
      } catch (caughtError) {
        if (!cancelled) {
          setError(
            caughtError instanceof Error
              ? caughtError.message
              : t("dashboard.admin.loadError")
          )
          setData(null)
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

  return <AdminOverview data={data} isLoading={isLoading} error={error} />
}
