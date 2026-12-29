"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import {
  LoaderCircle,
  RotateCcw,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react"

import { useTranslation } from "@/components/language-provider"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import type { PublicBatchSort, PublicBatchesQuery } from "@/lib/types/public-batches"

import {
  buildPublicBatchesHref,
  publicBatchCategoryOptions,
  publicBatchDistricts,
  publicBatchSortOptions,
} from "./public-batches-options"

type PublicBatchesToolbarProps = {
  query: PublicBatchesQuery
  total: number
  page: number
  limit: number
}

function PublicBatchesToolbar({
  query,
  total,
  page,
  limit,
}: PublicBatchesToolbarProps) {
  const { t, language } = useTranslation()
  const router = useRouter()
  const [searchValue, setSearchValue] = React.useState(query.search ?? "")
  const [isPending, startTransition] = React.useTransition()
  const searchTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null)
  const [ownSearch, setOwnSearch] = React.useState<string | null>(null)
  const committedSearch = query.search ?? ""
  const [lastCommittedSearch, setLastCommittedSearch] =
    React.useState(committedSearch)

  if (committedSearch !== lastCommittedSearch) {
    setLastCommittedSearch(committedSearch)

    if (ownSearch !== committedSearch) {
      setSearchValue(committedSearch)
    }

    setOwnSearch(null)
  }

  React.useEffect(
    () => () => {
      if (searchTimerRef.current) {
        clearTimeout(searchTimerRef.current)
      }
    },
    []
  )

  const navigate = React.useCallback(
    (
      nextQuery: {
        search?: string
        category?: string
        district?: string
        sort?: PublicBatchSort | ""
      },
      method: "push" | "replace"
    ) => {
      setOwnSearch(nextQuery.search?.trim() ?? "")
      const href = buildPublicBatchesHref({
        search: nextQuery.search,
        category: nextQuery.category,
        district: nextQuery.district,
        sort: nextQuery.sort || undefined,
      })

      startTransition(() => {
        if (method === "replace") {
          router.replace(href, { scroll: false })
        } else {
          router.push(href, { scroll: false })
        }
      })
    },
    [router]
  )

  const clearSearchTimer = React.useCallback(() => {
    if (searchTimerRef.current) {
      clearTimeout(searchTimerRef.current)
      searchTimerRef.current = null
    }
  }, [])

  const currentSearch = searchValue.trim()

  const handleSearchChange = React.useCallback(
    (value: string) => {
      setSearchValue(value)
      clearSearchTimer()

      searchTimerRef.current = setTimeout(() => {
        const normalized = value.trim()

        if (normalized === committedSearch) {
          return
        }

        navigate(
          {
            search: normalized || undefined,
            category: query.category,
            district: query.district,
            sort: query.sort,
          },
          "replace"
        )
      }, 350)
    },
    [clearSearchTimer, committedSearch, navigate, query]
  )

  const handleSearchClear = React.useCallback(() => {
    clearSearchTimer()
    setSearchValue("")

    if (!committedSearch) {
      return
    }

    navigate(
      {
        search: undefined,
        category: query.category,
        district: query.district,
        sort: query.sort,
      },
      "replace"
    )
  }, [clearSearchTimer, committedSearch, navigate, query])

  const handleCategoryChange = React.useCallback(
    (value: string) => {
      clearSearchTimer()
      navigate(
        {
          search: currentSearch || undefined,
          category: value === "all" ? undefined : value,
          district: query.district,
          sort: query.sort,
        },
        "push"
      )
    },
    [clearSearchTimer, currentSearch, navigate, query]
  )

  const handleDistrictChange = React.useCallback(
    (value: string) => {
      clearSearchTimer()
      navigate(
        {
          search: currentSearch || undefined,
          category: query.category,
          district: value === "all" ? undefined : value,
          sort: query.sort,
        },
        "push"
      )
    },
    [clearSearchTimer, currentSearch, navigate, query]
  )

  const handleSortChange = React.useCallback(
    (value: string) => {
      clearSearchTimer()
      navigate(
        {
          search: currentSearch || undefined,
          category: query.category,
          district: query.district,
          sort: value === "default" ? undefined : (value as PublicBatchSort),
        },
        "push"
      )
    },
    [clearSearchTimer, currentSearch, navigate, query]
  )

  const handleClearFilters = React.useCallback(() => {
    clearSearchTimer()
    setSearchValue("")
    navigate(
      {
        search: undefined,
        category: undefined,
        district: undefined,
        sort: undefined,
      },
      "push"
    )
  }, [clearSearchTimer, navigate])

  const hasActiveFilters = Boolean(
    query.search || query.category || query.district || query.sort
  )
  const from = total > 0 ? (page - 1) * limit + 1 : 0
  const to = total > 0 ? Math.min(page * limit, total) : 0
  const categoryOptions =
    query.category &&
    !publicBatchCategoryOptions.some(
      (option) => option.value === query.category
    )
      ? [
          ...publicBatchCategoryOptions,
          { value: query.category, labelKey: null },
        ]
      : publicBatchCategoryOptions
  const districtOptions =
    query.district && !publicBatchDistricts.some((d) => d.value === query.district)
      ? [{ value: query.district, labelEn: query.district, labelBn: query.district }, ...publicBatchDistricts]
      : publicBatchDistricts

  return (
    <div className="mt-10 rounded-2xl border border-border/70 bg-card/80 p-4 shadow-sm shadow-primary/5 backdrop-blur-sm sm:mt-12 sm:p-5">
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1.5fr)_repeat(3,minmax(0,1fr))_auto] lg:items-end">
        <div className="min-w-0">
          <label
            htmlFor="public-batches-search"
            className="mb-1.5 block text-xs font-medium text-muted-foreground"
          >
            {t("common.actions.search")}
          </label>
          <div className="relative">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <Input
              id="public-batches-search"
              type="search"
              value={searchValue}
              onChange={(event) => handleSearchChange(event.target.value)}
              placeholder={t("harvest.searchPlaceholder")}
              aria-label={t("harvest.searchPlaceholder")}
              className="h-10 rounded-xl border-border/70 bg-background pr-10 pl-9 text-sm shadow-xs dark:bg-input/20"
            />
            {searchValue ? (
              <Button
                type="button"
                variant="ghost"
                size="icon-xs"
                onClick={handleSearchClear}
                aria-label={t("common.actions.clear")}
                className="absolute top-1/2 right-2 -translate-y-1/2 rounded-full text-muted-foreground hover:text-foreground"
              >
                <X className="size-3.5" aria-hidden="true" />
              </Button>
            ) : null}
          </div>
        </div>

        <div className="min-w-0">
          <label
            htmlFor="public-batches-category"
            className="mb-1.5 block text-xs font-medium text-muted-foreground"
          >
            {t("harvest.filters.category")}
          </label>
          <NativeSelect
            id="public-batches-category"
            value={query.category ?? "all"}
            onChange={(event) => handleCategoryChange(event.target.value)}
            aria-label={t("harvest.filters.category")}
            className="w-full [&_select]:h-10 [&_select]:rounded-xl [&_select]:border-border/70 [&_select]:bg-background [&_select]:text-sm dark:[&_select]:bg-input/20"
          >
            <NativeSelectOption value="all">
              {t("harvest.filters.allCategories")}
            </NativeSelectOption>
            {categoryOptions.map((option) => (
              <NativeSelectOption key={option.value} value={option.value}>
                {option.labelKey ? t(option.labelKey) : option.value}
              </NativeSelectOption>
            ))}
          </NativeSelect>
        </div>

        <div className="min-w-0">
          <label
            htmlFor="public-batches-district"
            className="mb-1.5 block text-xs font-medium text-muted-foreground"
          >
            {t("harvest.filters.district")}
          </label>
          <NativeSelect
            id="public-batches-district"
            value={query.district ?? "all"}
            onChange={(event) => handleDistrictChange(event.target.value)}
            aria-label={t("harvest.filters.district")}
            className="w-full [&_select]:h-10 [&_select]:rounded-xl [&_select]:border-border/70 [&_select]:bg-background [&_select]:text-sm dark:[&_select]:bg-input/20"
          >
            <NativeSelectOption value="all">
              {t("harvest.filters.allDistricts")}
            </NativeSelectOption>
            {districtOptions.map((district) => (
              <NativeSelectOption key={district.value} value={district.value}>
                {language === "bn" ? district.labelBn : district.labelEn}
              </NativeSelectOption>
            ))}
          </NativeSelect>
        </div>

        <div className="min-w-0">
          <label
            htmlFor="public-batches-sort"
            className="mb-1.5 block text-xs font-medium text-muted-foreground"
          >
            {t("harvest.filters.sort")}
          </label>
          <NativeSelect
            id="public-batches-sort"
            value={query.sort ?? "default"}
            onChange={(event) => handleSortChange(event.target.value)}
            aria-label={t("harvest.filters.sort")}
            className="w-full [&_select]:h-10 [&_select]:rounded-xl [&_select]:border-border/70 [&_select]:bg-background [&_select]:text-sm dark:[&_select]:bg-input/20"
          >
            <NativeSelectOption value="default">
              {t("harvest.sort.default")}
            </NativeSelectOption>
            {publicBatchSortOptions.map((option) => (
              <NativeSelectOption key={option.value} value={option.value}>
                {t(option.labelKey)}
              </NativeSelectOption>
            ))}
          </NativeSelect>
        </div>

        <Button
          type="button"
          variant="outline"
          onClick={handleClearFilters}
          disabled={!hasActiveFilters || isPending}
          className="h-10 rounded-xl border-border/70 bg-background px-4 text-sm shadow-xs dark:bg-input/20"
        >
          <RotateCcw className="size-4" aria-hidden="true" />
          {t("harvest.filters.clear")}
        </Button>
      </div>

      <div
        aria-live="polite"
        className="mt-4 flex min-h-5 items-center justify-between gap-3 border-t border-border/60 pt-3 text-xs text-muted-foreground"
      >
        <p>
          {total > 0
            ? t("harvest.results.summary", { from, to, total })
            : t("harvest.results.total", { total: 0 })}
        </p>
        {isPending ? (
          <span className="inline-flex items-center gap-1.5 text-primary">
            <LoaderCircle
              className="size-3.5 animate-spin motion-reduce:animate-none"
              aria-hidden="true"
            />
            {t("common.actions.loading")}
          </span>
        ) : (
          <SlidersHorizontal className="hidden size-4 sm:block" aria-hidden="true" />
        )}
      </div>
    </div>
  )
}

export { PublicBatchesToolbar }
