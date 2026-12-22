"use client"

import * as React from "react"

import {
  getAdminUsers,
  setOperatorVerification,
} from "@/lib/action/admin-users"
import type { AdminUser } from "@/lib/types/admin-users"

import { AdminUsersManagement } from "./_components/admin-users-management"

const USERS_PAGE_SIZE = 100

export default function AdminUsersManagementPage() {
  const [users, setUsers] = React.useState<AdminUser[] | null>(null)
  const [isLoading, setIsLoading] = React.useState(true)
  const [error, setError] = React.useState<string | null>(null)

  React.useEffect(() => {
    let isCancelled = false

    async function loadUsers() {
      setIsLoading(true)
      setError(null)

      try {
        const firstPage = await getAdminUsers({
          page: 1,
          limit: USERS_PAGE_SIZE,
        })

        let allUsers = firstPage.users

        if (firstPage.meta.totalPages > 1) {
          const remainingPages = await Promise.all(
            Array.from(
              { length: firstPage.meta.totalPages - 1 },
              (_, index) =>
                getAdminUsers({
                  page: index + 2,
                  limit: USERS_PAGE_SIZE,
                })
            )
          )

          allUsers = [
            ...allUsers,
            ...remainingPages.flatMap((page) => page.users),
          ]
        }

        if (!isCancelled) {
          setUsers(allUsers)
        }
      } catch (caughtError) {
        if (!isCancelled) {
          setError(
            caughtError instanceof Error
              ? caughtError.message
              : "Unable to load users."
          )
          setUsers(null)
        }
      } finally {
        if (!isCancelled) {
          setIsLoading(false)
        }
      }
    }

    void loadUsers()

    return () => {
      isCancelled = true
    }
  }, [])

  async function handleVerifyChange(user: AdminUser, nextVerified: boolean) {
    const updatedUser = await setOperatorVerification(user, nextVerified)

    setUsers((currentUsers) =>
      (currentUsers ?? []).map((currentUser) =>
        currentUser.id === updatedUser.id ? updatedUser : currentUser
      )
    )
  }

  return (
    <AdminUsersManagement
      users={users}
      isLoading={isLoading}
      error={error}
      onVerifyChange={handleVerifyChange}
    />
  )
}
