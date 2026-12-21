"use client"

import { Loader2, UserCheck, UserX } from "lucide-react"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import type { UserVerifyDialogProps } from "@/lib/types/admin-users"

function UserVerifyDialog({
  user,
  open,
  onOpenChange,
  isSubmitting = false,
  error = null,
  onConfirm,
}: UserVerifyDialogProps) {
  const isVerified = user?.verificationStatus === "verified"
  const actionLabel = isVerified ? "Unverify operator" : "Verify operator"
  const title = isVerified ? "Unverify this operator?" : "Verify this operator?"
  const description = user
    ? isVerified
      ? `Unverify ${user.name || user.email}. They will no longer be shown as a verified operator.`
      : `Verify ${user.name || user.email} so they can operate as a verified farmer on Krishok Bazar.`
    : ""

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent className="rounded-2xl sm:max-w-md">
        <AlertDialogHeader>
          <AlertDialogMedia
            className={
              isVerified
                ? "rounded-xl bg-destructive/10 text-destructive"
                : "rounded-xl bg-primary/10 text-primary"
            }
          >
            {isVerified ? (
              <UserX aria-hidden="true" />
            ) : (
              <UserCheck aria-hidden="true" />
            )}
          </AlertDialogMedia>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          <AlertDialogDescription>{description}</AlertDialogDescription>
        </AlertDialogHeader>

        {error ? (
          <p
            role="alert"
            className="rounded-xl border border-destructive/20 bg-destructive/5 px-3 py-2 text-sm text-destructive"
          >
            {error}
          </p>
        ) : null}

        <AlertDialogFooter>
          <AlertDialogCancel disabled={isSubmitting}>Cancel</AlertDialogCancel>
          <AlertDialogAction
            variant={isVerified ? "destructive" : "default"}
            onClick={onConfirm}
            disabled={isSubmitting || !user}
          >
            {isSubmitting ? (
              <Loader2 className="animate-spin" aria-hidden="true" />
            ) : null}
            {actionLabel}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

export { UserVerifyDialog }
