import { profileDistricts } from "@/app/dashboard/profile/_components/profile-options"
import type { TranslationKey } from "@/lib/i18n"
import type { PublicBatchSort } from "@/lib/types/public-batches"

const PUBLIC_BATCHES_PAGE_SIZE = 9

const publicBatchCategoryOptions: {
  value: string
  labelKey: TranslationKey
}[] = [
  { value: "Fruit", labelKey: "category.fruits" },
  { value: "Vegetable", labelKey: "category.vegetables" },
  { value: "Rice & Grain", labelKey: "category.riceGrains" },
  { value: "Fish", labelKey: "category.fish" },
  { value: "Honey & Dairy", labelKey: "category.honeyDairy" },
  { value: "Spice", labelKey: "category.spices" },
]

const publicBatchSortOptions: {
  value: PublicBatchSort
  labelKey: TranslationKey
}[] = [
  { value: "price-asc", labelKey: "harvest.sort.priceAsc" },
  { value: "price-desc", labelKey: "harvest.sort.priceDesc" },
  { value: "date-asc", labelKey: "harvest.sort.dateAsc" },
  { value: "date-desc", labelKey: "harvest.sort.dateDesc" },
]

const publicBatchDistricts = profileDistricts

function isPublicBatchSort(value: unknown): value is PublicBatchSort {
  return publicBatchSortOptions.some((option) => option.value === value)
}

type PublicBatchesUrlQuery = {
  search?: string
  category?: string
  district?: string
  sort?: PublicBatchSort
  page?: number
}

function buildPublicBatchesHref(query: PublicBatchesUrlQuery = {}) {
  const params = new URLSearchParams()
  const search = query.search?.trim()
  const category = query.category?.trim()
  const district = query.district?.trim()

  if (search) {
    params.set("search", search)
  }

  if (category) {
    params.set("category", category)
  }

  if (district) {
    params.set("district", district)
  }

  if (query.sort) {
    params.set("sort", query.sort)
  }

  if (
    typeof query.page === "number" &&
    Number.isInteger(query.page) &&
    query.page > 1
  ) {
    params.set("page", String(query.page))
  }

  const queryString = params.toString()

  return queryString ? `/harvest-batches?${queryString}` : "/harvest-batches"
}

export {
  PUBLIC_BATCHES_PAGE_SIZE,
  buildPublicBatchesHref,
  isPublicBatchSort,
  publicBatchCategoryOptions,
  publicBatchDistricts,
  publicBatchSortOptions,
}
