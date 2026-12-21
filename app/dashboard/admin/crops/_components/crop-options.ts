import type {
  CropCategory,
  CropSeason,
  CropStatus,
} from "@/lib/types/admin-crops"

const cropCategoryOptions: { value: CropCategory; label: string }[] = [
  { value: "vegetable", label: "Vegetable" },
  { value: "fruit", label: "Fruit" },
  { value: "grain", label: "Grain" },
  { value: "spice", label: "Spice" },
  { value: "pulse", label: "Pulse" },
  { value: "other", label: "Other" },
]

const cropSeasonOptions: { value: CropSeason; label: string }[] = [
  { value: "summer", label: "Summer" },
  { value: "monsoon", label: "Monsoon" },
  { value: "winter", label: "Winter" },
  { value: "all-year", label: "All Year" },
]

const cropCategoryLabels = Object.fromEntries(
  cropCategoryOptions.map((option) => [option.value, option.label])
) as Record<CropCategory, string>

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
