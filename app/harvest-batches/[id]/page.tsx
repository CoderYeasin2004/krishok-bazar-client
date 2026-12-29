import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { getPublicBatchById } from "@/lib/action/public-batches"
import type { PublicBatchDetail as PublicBatchDetailData } from "@/lib/types/public-batches"

import { translate } from "@/lib/i18n/translations"
import { PublicBatchDetail } from "./_components/public-batch-detail"
import { PublicBatchDetailError } from "./_components/public-batch-detail-error"

export const metadata: Metadata = {
  title: "Harvest Batch Details",
  description:
    "View harvest batch details and pre-order fresh produce directly from local farms.",
}

export default async function HarvestBatchDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const batchId = id.trim()

  if (!batchId) {
    notFound()
  }

  let batch: PublicBatchDetailData | null = null
  let error: string | null = null

  try {
    batch = await getPublicBatchById(batchId)
  } catch (caughtError) {
    error =
      caughtError instanceof Error && caughtError.message.trim()
        ? caughtError.message
        : translate("en", "page.harvestBatchDetail.loadError")
  }

  if (error) {
    return <PublicBatchDetailError message={error} />
  }

  if (!batch) {
    notFound()
  }

  return <PublicBatchDetail batch={batch} />
}
