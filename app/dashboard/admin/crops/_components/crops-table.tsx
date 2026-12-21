"use client"

import {
  CircleCheck,
  CircleMinus,
  Pencil,
  Power,
  PowerOff,
  Sprout,
  Trash2,
  type LucideIcon,
} from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import type {
  AdminCrop,
  CropsTableProps,
  CropStatus,
} from "@/lib/types/admin-crops"

import {
  cropCategoryLabels,
  cropSeasonLabels,
  cropStatusLabels,
} from "./crop-options"

const statusConfig: Record<
  CropStatus,
  { className: string; icon: LucideIcon }
> = {
  active: {
    className: "border-primary/20 bg-primary/10 text-primary",
    icon: CircleCheck,
  },
  inactive: {
    className: "border-border bg-muted/60 text-muted-foreground",
    icon: CircleMinus,
  },
}

function CropImage({ crop }: { crop: AdminCrop }) {
  return (
    <Avatar className="size-12 rounded-xl after:rounded-xl">
      {crop.imageUrl ? (
        <AvatarImage
          src={crop.imageUrl}
          alt={crop.name}
          className="rounded-xl object-cover"
        />
      ) : null}
      <AvatarFallback className="rounded-xl bg-primary/10 text-primary">
        <Sprout className="size-5" aria-hidden="true" />
      </AvatarFallback>
    </Avatar>
  )
}

function CategoryBadge({ crop }: { crop: AdminCrop }) {
  return (
    <Badge
      variant="outline"
      className="border-border bg-muted/40 px-2 py-0.5 font-medium text-muted-foreground"
    >
      {cropCategoryLabels[crop.category]}
    </Badge>
  )
}

function StatusBadge({ status }: { status: CropStatus }) {
  const config = statusConfig[status]
  const Icon = config.icon

  return (
    <Badge
      variant="outline"
      className={`gap-1 px-2 py-0.5 font-medium [&>svg]:size-3.5 ${config.className}`}
    >
      <Icon aria-hidden="true" />
      {cropStatusLabels[status]}
    </Badge>
  )
}

function CropActions({
  crop,
  onEdit,
  onRequestDelete,
  onRequestToggleStatus,
}: {
  crop: AdminCrop
  onEdit: (crop: AdminCrop) => void
  onRequestDelete: (crop: AdminCrop) => void
  onRequestToggleStatus: (crop: AdminCrop) => void
}) {
  const isActive = crop.status === "active"
  const label = crop.name || "crop"

  return (
    <div className="flex items-center justify-end gap-1">
      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={() => onRequestToggleStatus(crop)}
        aria-label={`${isActive ? "Deactivate" : "Activate"} ${label}`}
        className="rounded-lg border-border/70"
      >
        {isActive ? (
          <PowerOff aria-hidden="true" />
        ) : (
          <Power aria-hidden="true" />
        )}
        {isActive ? "Deactivate" : "Activate"}
      </Button>
      <Button
        type="button"
        variant="ghost"
        size="icon-sm"
        onClick={() => onEdit(crop)}
        aria-label={`Edit ${label}`}
        title="Edit crop"
        className="rounded-lg text-muted-foreground hover:bg-primary/10 hover:text-primary"
      >
        <Pencil aria-hidden="true" />
      </Button>
      <Button
        type="button"
        variant="ghost"
        size="icon-sm"
        onClick={() => onRequestDelete(crop)}
        aria-label={`Delete ${label}`}
        title="Delete crop"
        className="rounded-lg text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
      >
        <Trash2 aria-hidden="true" />
      </Button>
    </div>
  )
}

function CropsTableSkeleton() {
  return (
    <>
      <div className="hidden md:block">
        <Table className="min-w-[900px]">
          <TableHeader className="bg-muted/30">
            <TableRow className="hover:bg-transparent">
              {["Image", "Name", "Category", "Season", "Status", "Actions"].map(
                (heading) => (
                  <TableHead
                    key={heading}
                    className="h-11 px-4 text-xs font-semibold tracking-wide text-muted-foreground uppercase"
                  >
                    {heading}
                  </TableHead>
                )
              )}
            </TableRow>
          </TableHeader>
          <TableBody>
            {Array.from({ length: 5 }).map((_, index) => (
              <TableRow key={index} className="hover:bg-transparent">
                <TableCell className="px-4 py-3">
                  <Skeleton className="size-12 rounded-xl" />
                </TableCell>
                <TableCell className="px-4 py-3">
                  <Skeleton className="h-4 w-32 rounded-md" />
                </TableCell>
                <TableCell className="px-4 py-3">
                  <Skeleton className="h-5 w-20 rounded-full" />
                </TableCell>
                <TableCell className="px-4 py-3">
                  <Skeleton className="h-4 w-20 rounded-md" />
                </TableCell>
                <TableCell className="px-4 py-3">
                  <Skeleton className="h-5 w-20 rounded-full" />
                </TableCell>
                <TableCell className="px-4 py-3">
                  <Skeleton className="ml-auto h-7 w-52 rounded-lg" />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <div className="flex flex-col gap-3 p-4 md:hidden">
        {Array.from({ length: 3 }).map((_, index) => (
          <div
            key={index}
            className="flex flex-col gap-3 rounded-xl border border-border/70 bg-background/60 p-3.5"
          >
            <div className="flex items-center gap-3">
              <Skeleton className="size-12 rounded-xl" />
              <div className="flex flex-1 flex-col gap-1.5">
                <Skeleton className="h-4 w-32 rounded-md" />
                <Skeleton className="h-5 w-20 rounded-full" />
              </div>
            </div>
            <Skeleton className="h-7 w-full rounded-lg" />
          </div>
        ))}
      </div>
    </>
  )
}

function CropsTable({
  crops,
  isLoading = false,
  onEdit,
  onRequestDelete,
  onRequestToggleStatus,
}: CropsTableProps) {
  if (isLoading) {
    return <CropsTableSkeleton />
  }

  return (
    <>
      <div className="hidden md:block">
        <Table className="min-w-[900px]">
          <TableHeader className="bg-muted/30">
            <TableRow className="hover:bg-transparent">
              <TableHead className="h-11 w-20 px-4 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                Image
              </TableHead>
              <TableHead className="h-11 px-4 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                Name
              </TableHead>
              <TableHead className="h-11 px-4 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                Category
              </TableHead>
              <TableHead className="h-11 px-4 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                Season
              </TableHead>
              <TableHead className="h-11 px-4 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                Status
              </TableHead>
              <TableHead className="h-11 px-4 text-right text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                Actions
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {crops.map((crop) => (
              <TableRow
                key={crop.id}
                className="transition-colors hover:bg-primary/[0.03]"
              >
                <TableCell className="px-4 py-3">
                  <CropImage crop={crop} />
                </TableCell>
                <TableCell className="px-4 py-3">
                  <span className="block max-w-[240px] truncate font-medium text-foreground">
                    {crop.name || "Unnamed crop"}
                  </span>
                </TableCell>
                <TableCell className="px-4 py-3">
                  <CategoryBadge crop={crop} />
                </TableCell>
                <TableCell className="px-4 py-3 text-muted-foreground">
                  {cropSeasonLabels[crop.season]}
                </TableCell>
                <TableCell className="px-4 py-3">
                  <StatusBadge status={crop.status} />
                </TableCell>
                <TableCell className="px-4 py-3">
                  <CropActions
                    crop={crop}
                    onEdit={onEdit}
                    onRequestDelete={onRequestDelete}
                    onRequestToggleStatus={onRequestToggleStatus}
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <div className="flex flex-col gap-3 p-4 md:hidden">
        {crops.map((crop) => (
          <article
            key={crop.id}
            className="rounded-xl border border-border/70 bg-background/60 p-3.5 shadow-xs"
          >
            <div className="flex items-start gap-3">
              <CropImage crop={crop} />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-foreground">
                  {crop.name || "Unnamed crop"}
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-1.5">
                  <CategoryBadge crop={crop} />
                  <StatusBadge status={crop.status} />
                </div>
              </div>
            </div>

            <dl className="mt-3 border-t border-border/60 pt-3 text-xs">
              <div className="flex items-center justify-between gap-2">
                <dt className="text-muted-foreground">Season</dt>
                <dd className="font-medium text-foreground">
                  {cropSeasonLabels[crop.season]}
                </dd>
              </div>
            </dl>

            <div className="mt-3 border-t border-border/60 pt-3">
              <CropActions
                crop={crop}
                onEdit={onEdit}
                onRequestDelete={onRequestDelete}
                onRequestToggleStatus={onRequestToggleStatus}
              />
            </div>
          </article>
        ))}
      </div>
    </>
  )
}

export { CropsTable }
