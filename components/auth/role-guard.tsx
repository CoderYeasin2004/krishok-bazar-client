"use client"

import * as React from "react"
import { useRouter } from "next/navigation"

import { Spinner } from "@/components/ui/spinner"
import {
  authClient,
  normalizeRole,
  type AuthRole,
} from "@/lib/auth-client"

function RoleGuard({
  role,
  children,
}: {
  role: AuthRole
  children: React.ReactNode
}) {
  const router = useRouter()
  const { data: session, isPending } = authClient.useSession()
  const user = session?.user

  React.useEffect(() => {
    if (isPending) {
      return
    }

    if (!user) {
      router.replace("/login")
      return
    }

    const currentRole = normalizeRole(user.role)

    if (currentRole !== role) {
      router.replace("/unauthorized")
    }
  }, [isPending, role, router, user])

  if (isPending || !user || normalizeRole(user.role) !== role) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="flex min-h-[calc(100svh-6.5rem)] items-center justify-center gap-2 text-sm text-muted-foreground"
      >
        <Spinner className="size-4" aria-hidden="true" />
        <span>Checking your access…</span>
      </div>
    )
  }

  return <>{children}</>
}

export { RoleGuard }