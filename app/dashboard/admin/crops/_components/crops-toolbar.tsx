"use client"

import { Search, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import type { CropsToolbarProps } from "@/lib/types/admin-crops"

import { cropCategoryOptions } from "./crop-options"

function CropsToolbar({
  searchQuery,
  onSearchChange,
  categoryFilter,
  onCategoryFilterChange,
}: CropsToolbarProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="relative w-full sm:max-w-sm">
        <Search
          className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
          aria-hidden="true"
        />
        <Input
          type="search"
          value={searchQuery}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search crops by name"
          aria-label="Search crops by name"
          className="h-10 rounded-xl border-border/70 bg-background pr-9 pl-9 text-sm shadow-xs"
        />
        {searchQuery ? (
          <Button
            type="button"
            variant="ghost"
            size="icon-xs"
            onClick={() => onSearchChange("")}
            aria-label="Clear search"
            className="absolute top-1/2 right-2 -translate-y-1/2 rounded-full text-muted-foreground hover:text-foreground"
          >
            <X className="size-3.5" aria-hidden="true" />
          </Button>
        ) : null}
      </div>

      <div className="flex items-center gap-2">
        <label
          htmlFor="crop-category-filter"
          className="text-xs font-medium whitespace-nowrap text-muted-foreground"
        >
          Category
        </label>
        <NativeSelect
          id="crop-category-filter"
          value={categoryFilter}
          onChange={(event) =>
            onCategoryFilterChange(
              event.target.value as CropsToolbarProps["categoryFilter"]
            )
          }
          aria-label="Filter crops by category"
          className="min-w-40 flex-1 sm:w-48 sm:flex-none [&_select]:h-10 [&_select]:rounded-xl [&_select]:border-border/70 [&_select]:bg-background [&_select]:text-sm"
        >
          <NativeSelectOption value="all">All categories</NativeSelectOption>
          {cropCategoryOptions.map((option) => (
            <NativeSelectOption key={option.value} value={option.value}>
              {option.label}
            </NativeSelectOption>
          ))}
        </NativeSelect>
      </div>
    </div>
  )
}

export { CropsToolbar }
