"use client"

import * as React from "react"
import { useSearchParams, useRouter } from "next/navigation"
import Link from "next/link"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CheckCircle2, XCircle, Minus } from "lucide-react"
import { Spinner } from "@/components/ui/spinner"
import { useTranslation } from "@/components/language-provider"
import { fetchMyOrders } from "@/lib/api/order"
import { cn } from "@/lib/utils"

type VerifyStatus = "idle" | "verifying" | "paid" | "pending" | "failed"

function PaymentSuccessContent() {
  const { t } = useTranslation()
  const router = useRouter()
  const searchParams = useSearchParams()

  const [status, setStatus] = React.useState<VerifyStatus>("idle")
  const [error, setError] = React.useState<string | null>(null)

  React.useEffect(() => {
    const tranId = searchParams.get("tran_id")?.trim() ?? ""
    let cancelled = false

    async function verify() {
      setStatus("verifying")
      try {
        const orders = await fetchMyOrders()
        if (cancelled) return

        const matchedOrder =
          tranId.length > 0
            ? orders.find((order) => order.tranId === tranId)
            : orders[0]

        if (!matchedOrder) {
          setStatus("failed")
          return
        }

        if (matchedOrder.paymentStatus === "paid") {
          setStatus("paid")
        } else if (matchedOrder.paymentStatus === "pending") {
          setStatus("pending")
        } else {
          setStatus("failed")
        }
      } catch (caughtError) {
        if (cancelled) return
        setError(
          caughtError instanceof Error
            ? caughtError.message
            : t("toast.error")
        )
        setStatus("failed")
      }
    }

    void verify()

    return () => {
      cancelled = true
    }
  }, [searchParams, t])

  if (status === "verifying") {
    return (
      <section className="mx-auto max-w-md flex flex-col items-center justify-center px-4 py-12 sm:px-6 lg:py-16">
        <Spinner className="size-8" aria-hidden="true" />
        <h2 className="mt-4 text-lg font-semibold text-foreground">
          {t("batch.verifyingPayment")}
        </h2>
      </section>
    )
  }

  const isPaid = status === "paid"
  const isPending = status === "pending"

  return (
    <section className="mx-auto max-w-md px-4 py-12 sm:px-6 lg:py-16">
      <div
        className={cn(
          "flex size-16 shrink-0 items-center justify-center rounded-full",
          isPaid || isPending
            ? "bg-primary/10 text-primary border border-primary/20"
            : "bg-destructive/10 text-destructive border border-destructive/20"
        )}
      >
        {isPaid || isPending ? (
          <CheckCircle2 className="size-8" aria-hidden="true" />
        ) : (
          <XCircle className="size-8" aria-hidden="true" />
        )}
      </div>

      <div className="mt-6 text-center">
        <h2
          className={cn(
            "text-2xl font-semibold tracking-tight",
            isPaid || isPending ? "text-foreground" : "text-destructive"
          )}
        >
          {isPaid
            ? t("order.payment.success.title")
            : isPending
              ? t("order.payment.pending.title")
              : t("order.payment.failure.title")}
        </h2>
        <p className={cn("mt-2 text-sm", "text-muted-foreground")}>
          {isPaid
            ? t("order.payment.success.description")
            : isPending
              ? t("order.payment.pending.description")
              : error ?? t("order.payment.failure.description")}
        </p>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link href="/dashboard/user/orders">
            <Button className="w-full sm:w-auto">
              {t("order.payment.viewOrders")}
            </Button>
          </Link>
          {!isPaid && !isPending && (
            <Button
              type="button"
              variant="outline"
              onClick={() => router.replace("/harvest-batches")}
              className="w-full sm:w-auto"
            >
              <Minus className="size-4" aria-hidden="true" />
              {t("order.payment.retry")}
            </Button>
          )}
        </div>

        {error && (
          <div className="mt-4 p-3 rounded-xl border border-destructive/20 bg-destructive/5 text-xs text-destructive">
            {error}
          </div>
        )}
      </div>

      {!isPaid && !isPending && (
        <Badge variant="outline" className="mt-8">
          {t("order.payment.statusFailed")}
        </Badge>
      )}
    </section>
  )
}

export default function PaymentSuccessPage() {
  return (
    <React.Suspense
      fallback={
        <section className="mx-auto max-w-md flex flex-col items-center justify-center px-4 py-12 sm:px-6 lg:py-16">
          <Spinner className="size-8" aria-hidden="true" />
        </section>
      }
    >
      <PaymentSuccessContent />
    </React.Suspense>
  )
}
