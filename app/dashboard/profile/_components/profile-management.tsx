"use client"

import Link from "next/link"
import {
  ArrowLeft,
  LogIn,
  TriangleAlert,
  UserRound,
} from "lucide-react"
import { MotionConfig, motion } from "motion/react"

import { useTranslation } from "@/components/language-provider"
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
import { Skeleton } from "@/components/ui/skeleton"
import {
  authClient,
  getDashboardPath,
  normalizeRole,
  type AuthRole,
} from "@/lib/auth-client"
import type { ProfileSessionUser } from "@/lib/types/profile"

import { ProfileForm } from "./profile-form"

const easeOut: [number, number, number, number] = [0.22, 1, 0.36, 1]

const roleEyebrows: Record<AuthRole, string> = {
  user: "User Dashboard",
  operator: "Operator Dashboard",
  admin: "Admin Console",
}

function ProfilePageHeader({
  role,
  dashboardPath,
}: {
  role?: AuthRole
  dashboardPath?: string
}) {
  const { t } = useTranslation()

  return (
    <motion.header
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: easeOut }}
      className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
    >
      <div className="flex flex-col gap-1.5">
        <p className="text-xs font-semibold tracking-[0.18em] text-primary/70 uppercase">
          {role ? roleEyebrows[role] : "Dashboard"}
        </p>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          {t("profile.title")}
        </h1>
        <p className="max-w-2xl text-sm text-muted-foreground">
          {t("profile.subtitle")}
        </p>
      </div>

      {dashboardPath ? (
        <Button
          variant="outline"
          render={<Link href={dashboardPath} />}
          className="h-10 w-full rounded-xl sm:w-auto"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to dashboard
        </Button>
      ) : null}
    </motion.header>
  )
}

function ProfileLoadingSkeleton() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="grid gap-4 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] lg:items-start lg:gap-6"
    >
      <span className="sr-only">Loading profile…</span>

      <Card className="gap-0 rounded-2xl border-0 pt-0 shadow-sm ring-1 shadow-primary/5 ring-border/70 [--card-spacing:0]">
        <div className="flex flex-col items-center gap-3 border-b border-border/70 p-5 sm:p-6">
          <Skeleton className="size-20 rounded-2xl" />
          <Skeleton className="h-5 w-36 rounded-md" />
          <Skeleton className="h-4 w-44 rounded-md" />
          <Skeleton className="h-5 w-20 rounded-full" />
        </div>
        <div className="grid gap-4 p-5 sm:p-6">
          {Array.from({ length: 3 }).map((_, index) => (
            <div key={index} className="flex items-center gap-3">
              <Skeleton className="size-9 rounded-xl" />
              <div className="flex flex-1 flex-col gap-1.5">
                <Skeleton className="h-3 w-16 rounded-md" />
                <Skeleton className="h-4 w-28 rounded-md" />
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card className="gap-0 rounded-2xl border-0 pt-0 shadow-sm ring-1 shadow-primary/5 ring-border/70 [--card-spacing:0]">
        <div className="border-b border-border/70 p-5 sm:p-6">
          <div className="flex items-start gap-3">
            <Skeleton className="size-10 rounded-xl" />
            <div className="flex flex-col gap-2">
              <Skeleton className="h-4 w-36 rounded-md" />
              <Skeleton className="h-3 w-56 rounded-md" />
            </div>
          </div>
        </div>
        <div className="grid gap-5 p-5 sm:grid-cols-2 sm:p-6">
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="flex flex-col gap-2">
              <Skeleton className="h-3.5 w-20 rounded-md" />
              <Skeleton className="h-11 w-full rounded-xl" />
            </div>
          ))}
          <div className="flex flex-col gap-2 sm:col-span-2">
            <Skeleton className="h-3.5 w-20 rounded-md" />
            <Skeleton className="h-11 w-full rounded-xl" />
          </div>
        </div>
        <div className="flex flex-col-reverse gap-3 border-t border-border/70 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <Skeleton className="h-3 w-52 rounded-md" />
          <div className="flex gap-2">
            <Skeleton className="h-10 w-24 rounded-xl" />
            <Skeleton className="h-10 w-32 rounded-xl" />
          </div>
        </div>
      </Card>
    </div>
  )
}

function ProfileErrorState({ message }: { message: string }) {
  return (
    <Card className="gap-0 rounded-2xl border-0 pt-0 shadow-sm ring-1 shadow-primary/5 ring-border/70 [--card-spacing:0]">
      <div className="p-4 sm:p-6">
        <Empty className="border border-dashed border-destructive/30 bg-destructive/5 py-12">
          <EmptyHeader>
            <EmptyMedia
              variant="icon"
              className="size-11 rounded-xl bg-destructive/10 text-destructive ring-1 ring-destructive/10 [&_svg:not([class*='size-'])]:size-5"
            >
              <TriangleAlert aria-hidden="true" />
            </EmptyMedia>
            <EmptyTitle className="text-sm font-semibold">
              Unable to load profile
            </EmptyTitle>
            <EmptyDescription>{message}</EmptyDescription>
          </EmptyHeader>
        </Empty>
      </div>
    </Card>
  )
}

function ProfileNoSessionState() {
  return (
    <Card className="gap-0 rounded-2xl border-0 pt-0 shadow-sm ring-1 shadow-primary/5 ring-border/70 [--card-spacing:0]">
      <div className="p-4 sm:p-6">
        <Empty className="border border-dashed border-border/80 bg-muted/20 py-12">
          <EmptyHeader>
            <EmptyMedia
              variant="icon"
              className="size-11 rounded-xl bg-primary/10 text-primary ring-1 ring-primary/10 [&_svg:not([class*='size-'])]:size-5"
            >
              <UserRound aria-hidden="true" />
            </EmptyMedia>
            <EmptyTitle className="text-sm font-semibold">
              No active session
            </EmptyTitle>
            <EmptyDescription>
              Sign in to view and edit your profile.
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button
              render={<Link href="/login" />}
              className="h-10 rounded-xl shadow-sm shadow-primary/25"
            >
              <LogIn className="size-4" aria-hidden="true" />
              Sign in
            </Button>
          </EmptyContent>
        </Empty>
      </div>
    </Card>
  )
}

function ProfileManagement() {
  const { data: session, isPending, error } = authClient.useSession()
  const user = session?.user as ProfileSessionUser | undefined
  const role = user ? normalizeRole(user.role) : undefined
  const dashboardPath = role ? getDashboardPath(role) : undefined
  const errorMessage =
    error?.message?.trim() ||
    "Unable to load your profile. Please try again."

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative isolate min-h-[calc(100svh-6.5rem)] bg-linear-to-b from-background via-background to-secondary/40">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-72 bg-[radial-gradient(60%_100%_at_50%_0%,var(--accent),transparent_75%)] opacity-70"
        />

        <div className="mx-auto flex w-full max-w-[86rem] flex-col gap-6 px-3 py-5 sm:px-5 lg:px-6 lg:py-8">
          <ProfilePageHeader role={role} dashboardPath={dashboardPath} />

          {isPending ? (
            <ProfileLoadingSkeleton />
          ) : error && !user ? (
            <ProfileErrorState message={errorMessage} />
          ) : !user ? (
            <ProfileNoSessionState />
          ) : (
            <>
              {error ? (
                <div
                  role="alert"
                  className="rounded-2xl border border-destructive/20 bg-destructive/5 px-4 py-3 text-sm text-destructive"
                >
                  {errorMessage}
                </div>
              ) : null}
              <ProfileForm
                key={user.id ?? user.email ?? "profile"}
                user={user}
                role={role ?? "user"}
              />
            </>
          )}
        </div>
      </div>
    </MotionConfig>
  )
}

export { ProfileManagement }
