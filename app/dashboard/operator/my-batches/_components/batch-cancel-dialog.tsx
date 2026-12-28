"use client"

import * as React from "react"
import { Loader2, XCircle } from "lucide-react"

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
import type { BatchCancelDialogProps } from "@/lib/types/operator-my-batches"

function BatchCancelDialog({
  open,
  batch,
  onOpenChange,
  onConfirm,
}: BatchCancelDialogProps) {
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
          : "Unable to cancel batch."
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
            <XCircle aria-hidden="true" />
          </AlertDialogMedia>
          <AlertDialogTitle>Cancel this batch?</AlertDialogTitle>
          <AlertDialogDescription>
            Cancel {batch?.cropName || "this batch"}? The batch will be marked as
            cancelled and this action cannot be undone.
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
          <AlertDialogCancel disabled={isSubmitting}>
            Keep batch
          </AlertDialogCancel>
          <AlertDialogAction
            variant="destructive"
            onClick={handleConfirm}
            disabled={isSubmitting || !batch}
          >
            {isSubmitting ? (
              <Loader2 className="animate-spin" aria-hidden="true" />
            ) : null}
            {isSubmitting ? "Cancelling..." : "Cancel batch"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

export { BatchCancelDialog }
