"use client"

import * as React from "react"
import { Search, SlidersHorizontal, X } from "lucide-react"
import { motion } from "motion/react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import type { UserRoleFilter, UsersToolbarProps } from "@/lib/types/admin-users"
import { cn } from "@/lib/utils"

const roleFilters: { label: string; value: UserRoleFilter }[] = [
  { label: "All", value: "all" },
  { label: "User", value: "user" },
  { label: "Operator", value: "operator" },
  { label: "Admin", value: "admin" },
]

function UsersToolbar({
  searchQuery,
  onSearchChange,
  roleFilter,
  onRoleFilterChange,
}: UsersToolbarProps) {
  const indicatorId = React.useId()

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
          placeholder="Search by name or email"
          aria-label="Search users by name or email"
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

      <div
        role="group"
        aria-label="Filter users by role"
        className="flex items-center gap-2"
      >
        <SlidersHorizontal
          className="hidden size-4 shrink-0 text-muted-foreground sm:block"
          aria-hidden="true"
        />
        <div className="grid w-full grid-cols-4 gap-1 rounded-xl border border-border/70 bg-muted/40 p-1 sm:flex sm:w-auto">
          {roleFilters.map((filter) => {
            const isActive = roleFilter === filter.value

            return (
              <button
                key={filter.value}
                type="button"
                onClick={() => onRoleFilterChange(filter.value)}
                aria-pressed={isActive}
                className={cn(
                  "relative flex h-8 items-center justify-center rounded-lg px-2 text-xs font-medium transition-colors duration-200 outline-none focus-visible:ring-3 focus-visible:ring-ring/30 sm:px-3",
                  isActive
                    ? "text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {isActive ? (
                  <motion.span
                    aria-hidden="true"
                    layoutId={indicatorId}
                    transition={{
                      type: "spring",
                      stiffness: 380,
                      damping: 32,
                      mass: 0.7,
                    }}
                    className="absolute inset-0 rounded-lg bg-primary shadow-sm shadow-primary/25"
                  />
                ) : null}
                <span className="relative z-10">{filter.label}</span>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export { UsersToolbar }
