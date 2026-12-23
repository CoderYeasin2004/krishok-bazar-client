import type { Metadata } from "next"

import { getPublicBatches } from "@/lib/action/public-batches"
import type { PublicBatch } from "@/lib/types/public-batches"

import { PublicBatchesPage } from "./_components/public-batches-page"

export const metadata: Metadata = {
  title: "Harvest Batches",
  description:
    "Browse fresh, seasonal harvest batches directly from local farms.",
}

export default async function HarvestBatchesPage() {
  let batches: PublicBatch[] | null = null
  let error: string | null = null

  try {
    batches = await getPublicBatches()
  } catch (caughtError) {
    error =
      caughtError instanceof Error && caughtError.message.trim()
        ? caughtError.message
        : "Unable to load harvest batches."
  }

  return <PublicBatchesPage batches={batches} error={error} />
}
