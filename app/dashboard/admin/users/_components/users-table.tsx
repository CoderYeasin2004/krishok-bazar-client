"use client"

import {
  BadgeCheck,
  Clock3,
  ShieldAlert,
  ShieldCheck,
  Tractor,
  UserCheck,
  UserRound,
  UserX,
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
  AdminUser,
  UserRole,
  UsersTableProps,
  UserVerificationStatus,
} from "@/lib/types/admin-users"

const columnWidths = [
  "8.5%",
  "12.5%",
  "15%",
  "13%",
  "7.5%",
  "12.5%",
  "14%",
  "17%",
] as const

function UsersTableColumns() {
  return (
    <colgroup>
      {columnWidths.map((width, index) => (
        <col key={index} style={{ width }} />
      ))}
    </colgroup>
  )
}

const joinedDateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
})

const roleConfig: Record<
  UserRole,
  { label: string; className: string; icon: LucideIcon }
> = {
  admin: {
    label: "Admin",
    className: "border-primary/20 bg-primary/10 text-primary",
    icon: ShieldCheck,
  },
  operator: {
    label: "Operator",
    className:
      "border-amber-500/20 bg-amber-500/10 text-amber-700 dark:text-amber-300",
    icon: Tractor,
  },
  user: {
    label: "User",
    className: "border-border bg-muted/60 text-muted-foreground",
    icon: UserRound,
  },
}

const verificationConfig: Record<
  UserVerificationStatus,
  { label: string; className: string; icon: LucideIcon }
> = {
  verified: {
    label: "Verified",
    className: "border-primary/20 bg-primary/10 text-primary",
    icon: BadgeCheck,
  },
  pending: {
    label: "Pending",
    className:
      "border-amber-500/20 bg-amber-500/10 text-amber-700 dark:text-amber-300",
    icon: Clock3,
  },
  unverified: {
    label: "Unverified",
    className: "border-border bg-muted/60 text-muted-foreground",
    icon: ShieldAlert,
  },
}

function formatJoinedDate(value?: string | null) {
  if (!value) {
    return "—"
  }

  const date = new Date(value)

  if (Number.isNaN(date.getTime())) {
    return "—"
  }

  return joinedDateFormatter.format(date)
}

function getInitials(name: string) {
  const initials = name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("")

  return initials || "U"
}

function UserAvatar({ user }: { user: AdminUser }) {
  return (
    <Avatar className="size-10 ring-1 ring-border/70">
      {user.photoUrl ? (
        <AvatarImage src={user.photoUrl} alt={user.name || user.email} />
      ) : null}
      <AvatarFallback className="bg-primary/10 text-xs font-semibold text-primary">
        {getInitials(user.name)}
      </AvatarFallback>
    </Avatar>
  )
}

function RoleBadge({ role }: { role: UserRole }) {
  const config = roleConfig[role]
  const Icon = config.icon

  return (
    <Badge
      variant="outline"
      className={`gap-1 px-1.5! py-0.5 text-[11px]! font-medium xl:px-2! xl:text-xs! [&>svg]:size-3 ${config.className}`}
    >
      <Icon aria-hidden="true" />
      {config.label}
    </Badge>
  )
}

function VerificationBadge({ status }: { status: UserVerificationStatus }) {
  const config = verificationConfig[status]
  const Icon = config.icon

  return (
    <Badge
      variant="outline"
      className={`gap-1 px-1.5! py-0.5 text-[11px]! font-medium xl:px-2! xl:text-xs! [&>svg]:size-3 ${config.className}`}
    >
      <Icon aria-hidden="true" />
      {config.label}
    </Badge>
  )
}

function UserActionButton({
  user,
  onRequestVerifyToggle,
}: {
  user: AdminUser
  onRequestVerifyToggle: (user: AdminUser) => void
}) {
  const isVerified = user.verificationStatus === "verified"

  return (
    <Button
      type="button"
      size="sm"
      variant={isVerified ? "outline" : "default"}
      onClick={() => onRequestVerifyToggle(user)}
      aria-label={`${isVerified ? "Unverify" : "Verify"} ${user.name || user.email}`}
      className={
        isVerified
          ? "rounded-lg border-border/70 text-muted-foreground hover:text-foreground"
          : "rounded-lg shadow-sm shadow-primary/25"
      }
    >
      {isVerified ? (
        <UserX aria-hidden="true" />
      ) : (
        <UserCheck aria-hidden="true" />
      )}
      {isVerified ? "Unverify" : "Verify"}
    </Button>
  )
}

function UserActions({
  user,
  onRequestVerifyToggle,
}: {
  user: AdminUser
  onRequestVerifyToggle: (user: AdminUser) => void
}) {
  if (user.role !== "operator") {
    return (
      <span className="text-xs text-muted-foreground">
        <span aria-hidden="true">—</span>
        <span className="sr-only">No actions available</span>
      </span>
    )
  }

  return (
    <UserActionButton
      user={user}
      onRequestVerifyToggle={onRequestVerifyToggle}
    />
  )
}

function UsersTableSkeleton() {
  return (
    <>
      <div className="hidden md:block">
        <Table className="w-full table-fixed">
          <UsersTableColumns />
          <TableHeader className="bg-muted/30">
            <TableRow className="hover:bg-transparent">
              {[
                "Photo",
                "Name",
                "Email",
                "Role",
                "District",
                "Joined Date",
                "Verification Status",
                "Actions",
              ].map((heading) => (
                <TableHead
                  key={heading}
                  className="h-11 px-2 text-xs leading-tight font-semibold tracking-wide whitespace-normal text-muted-foreground uppercase xl:px-4"
                >
                  {heading}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {Array.from({ length: 5 }).map((_, index) => (
              <TableRow key={index} className="hover:bg-transparent">
                <TableCell className="px-2 py-3 xl:px-4">
                  <Skeleton className="size-10 rounded-full" />
                </TableCell>
                <TableCell className="px-2 py-3 xl:px-4">
                  <Skeleton className="h-4 w-full max-w-28 rounded-md" />
                </TableCell>
                <TableCell className="px-2 py-3 xl:px-4">
                  <Skeleton className="h-4 w-full max-w-40 rounded-md" />
                </TableCell>
                <TableCell className="px-2 py-3 xl:px-4">
                  <Skeleton className="h-5 w-full max-w-20 rounded-full" />
                </TableCell>
                <TableCell className="px-2 py-3 xl:px-4">
                  <Skeleton className="h-4 w-full max-w-20 rounded-md" />
                </TableCell>
                <TableCell className="px-2 py-3 xl:px-4">
                  <Skeleton className="h-4 w-full max-w-24 rounded-md" />
                </TableCell>
                <TableCell className="px-2 py-3 xl:px-4">
                  <Skeleton className="h-5 w-full max-w-24 rounded-full" />
                </TableCell>
                <TableCell className="px-2 py-3 xl:px-4">
                  <Skeleton className="ml-auto h-7 w-full max-w-20 rounded-lg" />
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
              <Skeleton className="size-10 rounded-full" />
              <div className="flex flex-1 flex-col gap-1.5">
                <Skeleton className="h-4 w-28 rounded-md" />
                <Skeleton className="h-3 w-40 rounded-md" />
              </div>
            </div>
            <div className="flex gap-1.5">
              <Skeleton className="h-5 w-20 rounded-full" />
              <Skeleton className="h-5 w-24 rounded-full" />
            </div>
          </div>
        ))}
      </div>
    </>
  )
}

function UsersTable({
  users,
  isLoading = false,
  onRequestVerifyToggle,
}: UsersTableProps) {
  if (isLoading) {
    return <UsersTableSkeleton />
  }

  return (
    <>
      <div className="hidden md:block">
        <Table className="w-full table-fixed text-xs xl:text-sm">
          <UsersTableColumns />
          <TableHeader className="bg-muted/30">
            <TableRow className="hover:bg-transparent">
              {[
                "Photo",
                "Name",
                "Email",
                "Role",
                "District",
                "Joined Date",
                "Verification Status",
                "Actions",
              ].map((heading) => (
                <TableHead
                  key={heading}
                  className={
                    heading === "Actions"
                      ? "h-11 px-2 text-right text-xs leading-tight font-semibold tracking-wide whitespace-normal text-muted-foreground uppercase xl:px-4"
                      : "h-11 px-2 text-xs leading-tight font-semibold tracking-wide whitespace-normal text-muted-foreground uppercase xl:px-4"
                  }
                >
                  {heading}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.map((user) => (
              <TableRow
                key={user.id}
                className="transition-colors hover:bg-primary/[0.03]"
              >
                <TableCell className="px-2 py-3 xl:px-4">
                  <UserAvatar user={user} />
                </TableCell>
                <TableCell className="px-2 py-3 xl:px-4">
                  <span
                    className="block w-full truncate font-medium text-foreground"
                    title={user.name || "Unnamed user"}
                  >
                    {user.name || "Unnamed user"}
                  </span>
                </TableCell>
                <TableCell className="px-2 py-3 xl:px-4">
                  <span
                    className="block w-full truncate text-muted-foreground"
                    title={user.email}
                  >
                    {user.email || "—"}
                  </span>
                </TableCell>
                <TableCell className="px-2 py-3 xl:px-4">
                  <RoleBadge role={user.role} />
                </TableCell>
                <TableCell className="px-2 py-3 text-muted-foreground xl:px-4">
                  <span
                    className="block truncate"
                    title={user.district?.trim() || undefined}
                  >
                    {user.district?.trim() || "—"}
                  </span>
                </TableCell>
                <TableCell className="px-2 py-3 text-muted-foreground tabular-nums xl:px-4">
                  {formatJoinedDate(user.joinedAt)}
                </TableCell>
                <TableCell className="px-2 py-3 xl:px-4">
                  <VerificationBadge status={user.verificationStatus} />
                </TableCell>
                <TableCell className="px-2 py-3 text-right xl:px-4">
                  <div className="flex justify-end">
                    <UserActions
                      user={user}
                      onRequestVerifyToggle={onRequestVerifyToggle}
                    />
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <div className="flex flex-col gap-3 p-4 md:hidden">
        {users.map((user) => (
          <article
            key={user.id}
            className="rounded-xl border border-border/70 bg-background/60 p-3.5 shadow-xs"
          >
            <div className="flex items-start gap-3">
              <UserAvatar user={user} />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-foreground">
                  {user.name || "Unnamed user"}
                </p>
                <p className="truncate text-xs text-muted-foreground">
                  {user.email || "—"}
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-1.5">
                  <RoleBadge role={user.role} />
                  <VerificationBadge status={user.verificationStatus} />
                </div>
              </div>
            </div>

            <dl className="mt-3 grid grid-cols-2 gap-2 border-t border-border/60 pt-3 text-xs">
              <div>
                <dt className="text-muted-foreground">District</dt>
                <dd className="mt-0.5 font-medium text-foreground">
                  {user.district?.trim() || "—"}
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Joined Date</dt>
                <dd className="mt-0.5 font-medium text-foreground tabular-nums">
                  {formatJoinedDate(user.joinedAt)}
                </dd>
              </div>
            </dl>

            {user.role === "operator" ? (
              <div className="mt-3 flex justify-end border-t border-border/60 pt-3">
                <UserActions
                  user={user}
                  onRequestVerifyToggle={onRequestVerifyToggle}
                />
              </div>
            ) : null}
          </article>
        ))}
      </div>
    </>
  )
}

export { UsersTable }
