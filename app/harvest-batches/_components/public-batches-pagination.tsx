"use client"

import Link from "next/link"
import {
  ChevronLeft,
  ChevronRight,
  MoreHorizontal,
} from "lucide-react"

import { useTranslation } from "@/components/language-provider"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import type { PublicBatchesQuery } from "@/lib/types/public-batches"

import { buildPublicBatchesHref } from "./public-batches-options"

type PublicBatchesPaginationProps = {
  query: Pick<
    PublicBatchesQuery,
    "search" | "category" | "district" | "sort"
  >
  page: number
  totalPages: number
}

function getPageItems(page: number, totalPages: number) {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, index) => index + 1)
  }

  if (page <= 4) {
    return [1, 2, 3, 4, 5, "ellipsis-end", totalPages] as const
  }

  if (page >= totalPages - 3) {
    return [
      1,
      "ellipsis-start",
      totalPages - 4,
      totalPages - 3,
      totalPages - 2,
      totalPages - 1,
      totalPages,
    ] as const
  }

  return [
    1,
    "ellipsis-start",
    page - 1,
    page,
    page + 1,
    "ellipsis-end",
    totalPages,
  ] as const
}

function PublicBatchesPagination({
  query,
  page,
  totalPages,
}: PublicBatchesPaginationProps) {
  const { t } = useTranslation()

  if (totalPages <= 1) {
    return null
  }

  const currentPage = Math.min(Math.max(page, 1), totalPages)
  const pageItems = getPageItems(currentPage, totalPages)
  const previousHref = buildPublicBatchesHref({
    ...query,
    page: currentPage - 1,
  })
  const nextHref = buildPublicBatchesHref({
    ...query,
    page: currentPage + 1,
  })

  return (
    <nav
      aria-label={t("harvest.pagination.label")}
      className="mt-10 flex flex-col items-center gap-3 sm:mt-12"
    >
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {currentPage > 1 ? (
          <Button
            nativeButton={false}
            variant="outline"
            render={<Link href={previousHref} scroll={false} />}
            className="h-9 rounded-full border-border/70 bg-background px-3.5 text-sm shadow-xs dark:bg-input/20"
          >
            <ChevronLeft className="size-4" aria-hidden="true" />
            <span className="hidden sm:inline">
              {t("harvest.pagination.previous")}
            </span>
          </Button>
        ) : (
          <Button
            type="button"
            variant="outline"
            disabled
            className="h-9 rounded-full border-border/70 bg-background px-3.5 text-sm shadow-xs dark:bg-input/20"
          >
            <ChevronLeft className="size-4" aria-hidden="true" />
            <span className="hidden sm:inline">
              {t("harvest.pagination.previous")}
            </span>
          </Button>
        )}

        {pageItems.map((item) =>
          typeof item === "number" ? (
            <Button
              key={item}
              nativeButton={false}
              variant={item === currentPage ? "default" : "outline"}
              render={<Link href={buildPublicBatchesHref({ ...query, page: item })} scroll={false} />}
              aria-current={item === currentPage ? "page" : undefined}
              aria-label={t("harvest.pagination.goToPage", { page: item })}
              className={cn(
                "size-9 rounded-full px-0 text-sm shadow-xs",
                item === currentPage
                  ? "bg-primary text-primary-foreground"
                  : "border-border/70 bg-background dark:bg-input/20"
              )}
            >
              {item}
            </Button>
          ) : (
            <span
              key={item}
              aria-hidden="true"
              className="flex size-9 items-center justify-center text-muted-foreground"
            >
              <MoreHorizontal className="size-4" />
            </span>
          )
        )}

        {currentPage < totalPages ? (
          <Button
            nativeButton={false}
            variant="outline"
            render={<Link href={nextHref} scroll={false} />}
            className="h-9 rounded-full border-border/70 bg-background px-3.5 text-sm shadow-xs dark:bg-input/20"
          >
            <span className="hidden sm:inline">
              {t("harvest.pagination.next")}
            </span>
            <ChevronRight className="size-4" aria-hidden="true" />
          </Button>
        ) : (
          <Button
            type="button"
            variant="outline"
            disabled
            className="h-9 rounded-full border-border/70 bg-background px-3.5 text-sm shadow-xs dark:bg-input/20"
          >
            <span className="hidden sm:inline">
              {t("harvest.pagination.next")}
            </span>
            <ChevronRight className="size-4" aria-hidden="true" />
          </Button>
        )}
      </div>

      <p className="text-xs text-muted-foreground">
        {t("harvest.pagination.pageOf", {
          page: currentPage,
          totalPages,
        })}
      </p>
    </nav>
  )
}

export { PublicBatchesPagination }
