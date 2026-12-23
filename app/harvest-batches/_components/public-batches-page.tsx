import type { PublicBatch } from "@/lib/types/public-batches"

import { PublicBatchCard } from "./public-batch-card"
import { PublicBatchesBackdrop } from "./public-batches-backdrop"
import { PublicBatchesEmpty } from "./public-batches-empty"
import { PublicBatchesError } from "./public-batches-error"
import { PublicBatchesHeader } from "./public-batches-header"

type PublicBatchesPageProps = {
  batches?: PublicBatch[] | null
  error?: string | null
}

function PublicBatchesPage({
  batches = null,
  error = null,
}: PublicBatchesPageProps) {
  const items = batches ?? []
  const hasBatches = items.length > 0

  return (
    <div className="relative isolate min-h-[calc(100svh-6.5rem)] overflow-hidden bg-background">
      <PublicBatchesBackdrop />

      <section
        aria-labelledby="harvest-batches-heading"
        className="mx-auto max-w-7xl px-4 pt-12 pb-16 sm:px-6 sm:pt-16 sm:pb-20 lg:px-8 lg:pt-20 lg:pb-24"
      >
        <PublicBatchesHeader />

        {error ? (
          <PublicBatchesError message={error} />
        ) : hasBatches ? (
          <div className="mt-10 grid gap-5 sm:mt-12 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-6">
            {items.map((batch, index) => (
              <PublicBatchCard
                key={batch.id || `${batch.cropName}-${index}`}
                batch={batch}
              />
            ))}
          </div>
        ) : (
          <PublicBatchesEmpty />
        )}
      </section>
    </div>
  )
}

export { PublicBatchesPage }
