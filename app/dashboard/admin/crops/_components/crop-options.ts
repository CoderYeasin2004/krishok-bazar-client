import type {
  CropCategory,
  CropSeason,
  CropStatus,
} from "@/lib/types/admin-crops"

const cropCategoryLabels: Record<CropCategory, string> = {
  vegetable: "Vegetable",
  fruit: "Fruit",
  grain: "Rice & Grain",
  spice: "Spice",
  pulse: "Pulse",
  fish: "Fish",
  dairy: "Honey & Dairy",
  other: "Other",
}

const cropCategoryOptions: { value: CropCategory; label: string }[] = [
  { value: "vegetable", label: cropCategoryLabels.vegetable },
  { value: "fruit", label: cropCategoryLabels.fruit },
  { value: "grain", label: cropCategoryLabels.grain },
  { value: "spice", label: cropCategoryLabels.spice },
  { value: "fish", label: cropCategoryLabels.fish },
  { value: "dairy", label: cropCategoryLabels.dairy },
]

const cropSeasonOptions: { value: CropSeason; label: string }[] = [
  { value: "summer", label: "Summer" },
  { value: "monsoon", label: "Monsoon" },
  { value: "winter", label: "Winter" },
  { value: "all-year", label: "All Year" },
]

const cropSeasonLabels = Object.fromEntries(
  cropSeasonOptions.map((option) => [option.value, option.label])
) as Record<CropSeason, string>

const cropStatusLabels: Record<CropStatus, string> = {
  active: "Active",
  inactive: "Inactive",
}

export {
  cropCategoryLabels,
  cropCategoryOptions,
  cropSeasonLabels,
  cropSeasonOptions,
  cropStatusLabels,
}
