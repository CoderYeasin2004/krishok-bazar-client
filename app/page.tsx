import { getPublicBatches } from "@/lib/action/public-batches"
import type { PublicBatch, PublicBatchesQuery } from "@/lib/types/public-batches"

import { HomeHero } from "@/components/home/home-hero"
import HomeLatestBatchesSection from "@/components/home/home-latest-batches-section"
import { WhyBuyDirect } from "@/components/home/why-buy-direct"

export default async function Page() {
  const query: PublicBatchesQuery = { limit: 6 }

  let batches: PublicBatch[] = []
  let error: string | null = null

  try {
    const result = await getPublicBatches(query)
    batches = result.batches
  } catch (caughtError) {
    error =
      caughtError instanceof Error && caughtError.message.trim()
        ? caughtError.message
        : "Unable to load harvest batches."
  }

  return (
    <>
      <HomeHero />
      <HomeLatestBatchesSection batches={batches} error={error} />
      <WhyBuyDirect />
    </>
  )
}
