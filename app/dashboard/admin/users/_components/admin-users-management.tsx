"use client"

import * as React from "react"
import { SearchX, Users } from "lucide-react"
import { motion } from "motion/react"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import type {
  AdminUser,
  AdminUsersManagementProps,
  UserRoleFilter,
} from "@/lib/types/admin-users"

import { UserVerifyDialog } from "./user-verify-dialog"
import { UsersTable } from "./users-table"
import { UsersToolbar } from "./users-toolbar"

const easeOut: [number, number, number, number] = [0.22, 1, 0.36, 1]

function AdminUsersManagement({
  users = null,
  isLoading = false,
  error = null,
  onVerifyChange,
}: AdminUsersManagementProps) {
  const [searchQuery, setSearchQuery] = React.useState("")
  const [roleFilter, setRoleFilter] = React.useState<UserRoleFilter>("all")
  const [selectedUser, setSelectedUser] = React.useState<AdminUser | null>(null)
  const [isDialogOpen, setIsDialogOpen] = React.useState(false)
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  const [dialogError, setDialogError] = React.useState<string | null>(null)

  const allUsers = React.useMemo(() => users ?? [], [users])
  const normalizedQuery = searchQuery.trim().toLowerCase()

  const filteredUsers = React.useMemo(() => {
    return allUsers.filter((user) => {
      if (roleFilter !== "all" && user.role !== roleFilter) {
        return false
      }

      if (!normalizedQuery) {
        return true
      }

      return (
        user.name.toLowerCase().includes(normalizedQuery) ||
        user.email.toLowerCase().includes(normalizedQuery)
      )
    })
  }, [allUsers, normalizedQuery, roleFilter])

  const hasUsers = allUsers.length > 0
  const hasActiveFilters = normalizedQuery.length > 0 || roleFilter !== "all"

  function clearFilters() {
    setSearchQuery("")
    setRoleFilter("all")
  }

  function handleRequestVerifyToggle(user: AdminUser) {
    setSelectedUser(user)
    setDialogError(null)
    setIsDialogOpen(true)
  }

  function handleDialogOpenChange(nextOpen: boolean) {
    if (isSubmitting && !nextOpen) {
      return
    }

    setIsDialogOpen(nextOpen)

    if (!nextOpen) {
      setDialogError(null)
    }
  }

  async function handleConfirmVerification() {
    if (!selectedUser) {
      return
    }

    const nextVerified = selectedUser.verificationStatus !== "verified"

    setIsSubmitting(true)
    setDialogError(null)

    try {
      await onVerifyChange?.(selectedUser, nextVerified)
      setIsDialogOpen(false)
    } catch (caughtError) {
      setDialogError(
        caughtError instanceof Error
          ? caughtError.message
          : "Unable to update verification status."
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <motion.header
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: easeOut }}
        className="flex flex-col gap-1.5"
      >
        <p className="text-xs font-semibold tracking-[0.18em] text-primary/70 uppercase">
          Admin Console
        </p>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          Users Management
        </h1>
        <p className="max-w-2xl text-sm text-muted-foreground">
          Search accounts, review roles and verify operators across Krishok
          Bazar.
        </p>
      </motion.header>

      {error ? (
        <div
          role="alert"
          className="rounded-2xl border border-destructive/20 bg-destructive/5 px-4 py-3 text-sm text-destructive"
        >
          {error}
        </div>
      ) : null}

      <motion.section
        aria-label="Users list"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: easeOut, delay: 0.08 }}
      >
        <Card className="gap-0 rounded-2xl border-0 pt-0 shadow-sm ring-1 shadow-primary/5 ring-border/70 [--card-spacing:0]">
          <div className="border-b border-border/70 p-4">
            <UsersToolbar
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              roleFilter={roleFilter}
              onRoleFilterChange={setRoleFilter}
            />
          </div>

          {!isLoading && hasUsers ? (
            <div className="flex items-center justify-between gap-2 border-b border-border/70 bg-muted/20 px-4 py-2.5 text-xs text-muted-foreground">
              <span aria-live="polite">
                {filteredUsers.length === allUsers.length
                  ? `${allUsers.length} ${allUsers.length === 1 ? "user" : "users"}`
                  : `Showing ${filteredUsers.length} of ${allUsers.length} users`}
              </span>
            </div>
          ) : null}

          {isLoading ? (
            <UsersTable
              users={[]}
              isLoading
              onRequestVerifyToggle={handleRequestVerifyToggle}
            />
          ) : hasUsers && filteredUsers.length > 0 ? (
            <UsersTable
              users={filteredUsers}
              onRequestVerifyToggle={handleRequestVerifyToggle}
            />
          ) : hasUsers && hasActiveFilters ? (
            <div className="p-4 sm:p-6">
              <Empty className="border border-dashed border-border/80 bg-muted/20 py-12">
                <EmptyHeader>
                  <EmptyMedia
                    variant="icon"
                    className="size-11 rounded-xl bg-primary/10 text-primary ring-1 ring-primary/10 [&_svg:not([class*='size-'])]:size-5"
                  >
                    <SearchX aria-hidden="true" />
                  </EmptyMedia>
                  <EmptyTitle className="text-sm font-semibold">
                    No users match your filters
                  </EmptyTitle>
                  <EmptyDescription>
                    Try a different name, email address or role filter.
                  </EmptyDescription>
                </EmptyHeader>
                <EmptyContent>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={clearFilters}
                    className="rounded-lg"
                  >
                    Clear filters
                  </Button>
                </EmptyContent>
              </Empty>
            </div>
          ) : (
            <div className="p-4 sm:p-6">
              <Empty className="border border-dashed border-border/80 bg-muted/20 py-12">
                <EmptyHeader>
                  <EmptyMedia
                    variant="icon"
                    className="size-11 rounded-xl bg-primary/10 text-primary ring-1 ring-primary/10 [&_svg:not([class*='size-'])]:size-5"
                  >
                    <Users aria-hidden="true" />
                  </EmptyMedia>
                  <EmptyTitle className="text-sm font-semibold">
                    No users yet
                  </EmptyTitle>
                  <EmptyDescription>
                    Registered users will appear here once the users API is
                    connected.
                  </EmptyDescription>
                </EmptyHeader>
              </Empty>
            </div>
          )}
        </Card>
      </motion.section>

      <UserVerifyDialog
        user={selectedUser}
        open={isDialogOpen}
        onOpenChange={handleDialogOpenChange}
        isSubmitting={isSubmitting}
        error={dialogError}
        onConfirm={handleConfirmVerification}
      />
    </div>
  )
}

export { AdminUsersManagement }
export type { AdminUsersManagementProps }
