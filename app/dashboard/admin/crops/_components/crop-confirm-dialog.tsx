"use client"

import { Loader2, Power, PowerOff, Trash2, type LucideIcon } from "lucide-react"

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
import type { CropConfirmDialogProps } from "@/lib/types/admin-crops"

type ConfirmationCopy = {
  title: string
  description: string
  actionLabel: string
  icon: LucideIcon
  destructive: boolean
  iconClassName: string
}

function getConfirmationCopy({
  crop,
  action,
}: Pick<CropConfirmDialogProps, "crop" | "action">): ConfirmationCopy {
  const label = crop?.name || "this crop"

  if (action === "delete") {
    return {
      title: "Delete this crop?",
      description: `Delete ${label} from the catalog. This action cannot be undone.`,
      actionLabel: "Delete crop",
      icon: Trash2,
      destructive: true,
      iconClassName: "rounded-xl bg-destructive/10 text-destructive",
    }
  }

  if (crop?.status === "active") {
    return {
      title: "Deactivate this crop?",
      description: `Deactivate ${label}. It will be hidden from active crop listings.`,
      actionLabel: "Deactivate crop",
      icon: PowerOff,
      destructive: false,
      iconClassName:
        "rounded-xl bg-amber-500/10 text-amber-700 dark:text-amber-300",
    }
  }

  return {
    title: "Activate this crop?",
    description: `Activate ${label} so it becomes available for new batches.`,
    actionLabel: "Activate crop",
    icon: Power,
    destructive: false,
    iconClassName: "rounded-xl bg-primary/10 text-primary",
  }
}

function CropConfirmDialog({
  open,
  crop,
  action,
  onOpenChange,
  isSubmitting = false,
  error = null,
  onConfirm,
}: CropConfirmDialogProps) {
  const copy = getConfirmationCopy({ crop, action })
  const Icon = copy.icon

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent className="rounded-2xl sm:max-w-md">
        <AlertDialogHeader>
          <AlertDialogMedia className={copy.iconClassName}>
            <Icon aria-hidden="true" />
          </AlertDialogMedia>
          <AlertDialogTitle>{copy.title}</AlertDialogTitle>
          <AlertDialogDescription>{copy.description}</AlertDialogDescription>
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
            variant={copy.destructive ? "destructive" : "default"}
            onClick={onConfirm}
            disabled={isSubmitting || !crop || !action}
          >
            {isSubmitting ? (
              <Loader2 className="animate-spin" aria-hidden="true" />
            ) : null}
            {copy.actionLabel}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

export { CropConfirmDialog }
