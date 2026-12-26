import type {
  PublicBatchesQuery,
  PublicBatchesResult,
} from "@/lib/types/public-batches"

import { PublicBatchCard } from "./public-batch-card"
import { PublicBatchesBackdrop } from "./public-batches-backdrop"
import { PublicBatchesEmpty } from "./public-batches-empty"
import { PublicBatchesError } from "./public-batches-error"
import { PublicBatchesHeader } from "./public-batches-header"
import { PUBLIC_BATCHES_PAGE_SIZE } from "./public-batches-options"
import { PublicBatchesPagination } from "./public-batches-pagination"
import { PublicBatchesToolbar } from "./public-batches-toolbar"

type PublicBatchesPageProps = {
  result?: PublicBatchesResult | null
  query?: PublicBatchesQuery
  error?: string | null
}

function PublicBatchesPage({
  result = null,
  query = {},
  error = null,
}: PublicBatchesPageProps) {
  const items = result?.batches ?? []
  const total = result?.total ?? 0
  const page = result?.page ?? query.page ?? 1
  const totalPages = result?.totalPages ?? 0
  const limit = query.limit ?? PUBLIC_BATCHES_PAGE_SIZE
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
        ) : (
          <>
            <PublicBatchesToolbar
              query={query}
              total={total}
              page={page}
              limit={limit}
            />

            {hasBatches ? (
              <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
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

            <PublicBatchesPagination
              query={query}
              page={page}
              totalPages={totalPages}
            />
          </>
        )}
      </section>
    </div>
  )
}

export { PublicBatchesPage }
