import type { Metadata } from "next"

import { getPublicBatches } from "@/lib/action/public-batches"
import type {
  PublicBatchSort,
  PublicBatchesQuery,
  PublicBatchesResult,
} from "@/lib/types/public-batches"

import {
  PUBLIC_BATCHES_PAGE_SIZE,
  isPublicBatchSort,
} from "./_components/public-batches-options"
import { translate } from "@/lib/i18n/translations"
import { PublicBatchesPage } from "./_components/public-batches-page"

export const metadata: Metadata = {
  title: "Harvest Batches",
  description:
    "Browse fresh, seasonal harvest batches directly from local farms.",
}

type HarvestBatchesPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}

function getSearchParam(value: string | string[] | undefined) {
  const rawValue = Array.isArray(value) ? value[0] : value

  if (typeof rawValue !== "string") {
    return undefined
  }

  const trimmed = rawValue.trim()

  return trimmed.length > 0 ? trimmed : undefined
}

function parsePage(value: string | string[] | undefined) {
  const rawValue = getSearchParam(value)

  if (!rawValue || !/^\d+$/.test(rawValue)) {
    return 1
  }

  const parsed = Number(rawValue)

  return Number.isSafeInteger(parsed) && parsed > 0 ? parsed : 1
}

export default async function HarvestBatchesPage({
  searchParams,
}: HarvestBatchesPageProps) {
  const params = await searchParams
  const rawSort = getSearchParam(params.sort)
  const sort: PublicBatchSort | undefined = isPublicBatchSort(rawSort)
    ? rawSort
    : undefined
  const query: PublicBatchesQuery = {
    search: getSearchParam(params.search),
    category: getSearchParam(params.category),
    district: getSearchParam(params.district),
    sort,
    page: parsePage(params.page),
    limit: PUBLIC_BATCHES_PAGE_SIZE,
  }

  let result: PublicBatchesResult | null = null
  let error: string | null = null

  try {
    result = await getPublicBatches(query)
  } catch (caughtError) {
    error =
      caughtError instanceof Error && caughtError.message.trim()
        ? caughtError.message
        : translate("en", "page.harvestBatches.loadError")
  }

  return <PublicBatchesPage result={result} query={query} error={error} />
}
