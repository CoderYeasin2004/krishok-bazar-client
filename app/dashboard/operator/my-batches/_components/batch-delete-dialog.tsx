"use client"

import * as React from "react"
import { Loader2, Trash2 } from "lucide-react"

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
import type { BatchDeleteDialogProps } from "@/lib/types/operator-my-batches"

function BatchDeleteDialog({
  open,
  batch,
  onOpenChange,
  onConfirm,
}: BatchDeleteDialogProps) {
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)

  React.useEffect(() => {
    if (!open) {
      return
    }

    const id = window.setTimeout(() => {
      setIsSubmitting(false)
      setError(null)
    }, 0)

    return () => window.clearTimeout(id)
  }, [open, batch])

  function handleOpenChange(nextOpen: boolean) {
    if (isSubmitting && !nextOpen) {
      return
    }

    onOpenChange(nextOpen)
  }

  async function handleConfirm() {
    if (!batch || isSubmitting) {
      return
    }

    setIsSubmitting(true)
    setError(null)

    try {
      await onConfirm(batch)
      onOpenChange(false)
    } catch (caughtError) {
      setError(
        caughtError instanceof Error
          ? caughtError.message
          : "Unable to delete batch."
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <AlertDialog open={open} onOpenChange={handleOpenChange}>
      <AlertDialogContent className="rounded-2xl sm:max-w-md">
        <AlertDialogHeader>
          <AlertDialogMedia className="rounded-xl bg-destructive/10 text-destructive">
            <Trash2 aria-hidden="true" />
          </AlertDialogMedia>
          <AlertDialogTitle>Delete this batch?</AlertDialogTitle>
          <AlertDialogDescription>
            Delete {batch?.cropName || "this batch"} from your batches. This
            action cannot be undone. Batches with confirmed orders cannot be
            deleted.
          </AlertDialogDescription>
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
            variant="destructive"
            onClick={handleConfirm}
            disabled={isSubmitting || !batch}
          >
            {isSubmitting ? (
              <Loader2 className="animate-spin" aria-hidden="true" />
            ) : null}
            {isSubmitting ? "Deleting..." : "Delete batch"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

export { BatchDeleteDialog }
