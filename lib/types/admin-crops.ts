/**
 * Shared types for the admin Crop Management page.
 */

export type CropCategory =
  "vegetable" | "fruit" | "grain" | "spice" | "pulse" | "other"

export type CropCategoryFilter = "all" | CropCategory

export type CropSeason = "summer" | "monsoon" | "winter" | "all-year"

export type CropStatus = "active" | "inactive"

export type CropFormMode = "create" | "edit"

export type CropConfirmAction = "delete" | "toggle-status"

export type AdminCrop = {
  id: string
  name: string
  category: CropCategory
  imageUrl?: string | null
  season: CropSeason
  description?: string | null
  status: CropStatus
}

export type CropFormValues = {
  name: string
  category: CropCategory
  imageUrl: string
  season: CropSeason
  description: string
}

export type AdminCropsManagementProps = {
  /** Crops in the catalog. `null` or omitted renders a clean empty state. */
  crops?: AdminCrop[] | null
  /** Renders skeleton rows while the first payload is loading. */
  isLoading?: boolean
  /** Human-readable message rendered when loading crops fails. */
  error?: string | null
  /**
   * Called after the admin submits the Add Crop form.
   * The UI is intentionally not wired to an API yet.
   */
  onCreateCrop?: (values: CropFormValues) => void | Promise<void>
  /** Called after the admin submits the Edit Crop form. */
  onUpdateCrop?: (
    crop: AdminCrop,
    values: CropFormValues
  ) => void | Promise<void>
  /** Called after the admin confirms deleting a crop. */
  onDeleteCrop?: (crop: AdminCrop) => void | Promise<void>
  /** Called after the admin confirms an Activate or Deactivate action. */
  onToggleCropStatus?: (
    crop: AdminCrop,
    nextStatus: CropStatus
  ) => void | Promise<void>
}

export type CropsToolbarProps = {
  searchQuery: string
  onSearchChange: (value: string) => void
  categoryFilter: CropCategoryFilter
  onCategoryFilterChange: (value: CropCategoryFilter) => void
}

export type CropsTableProps = {
  crops: AdminCrop[]
  isLoading?: boolean
  onEdit: (crop: AdminCrop) => void
  onRequestDelete: (crop: AdminCrop) => void
  onRequestToggleStatus: (crop: AdminCrop) => void
}

export type CropFormDialogProps = {
  open: boolean
  mode: CropFormMode
  crop: AdminCrop | null
  onOpenChange: (open: boolean) => void
  isSubmitting?: boolean
  error?: string | null
  onSubmit: (values: CropFormValues) => void
}

export type CropFormBodyProps = Omit<
  CropFormDialogProps,
  "open" | "onOpenChange"
> & {
  onClose: () => void
}

export type CropConfirmDialogProps = {
  open: boolean
  crop: AdminCrop | null
  action: CropConfirmAction | null
  onOpenChange: (open: boolean) => void
  isSubmitting?: boolean
  error?: string | null
  onConfirm: () => void
}
