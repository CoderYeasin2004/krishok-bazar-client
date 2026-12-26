"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { XCircle, Minus } from "lucide-react"
import { useTranslation } from "@/components/language-provider"

export default function PaymentFailPage() {
  const { t } = useTranslation()
  const router = useRouter()

  return (
    <section className="mx-auto max-w-md px-4 py-12 sm:px-6 lg:py-16">
      <div className="flex size-16 shrink-0 items-center justify-center rounded-full bg-destructive/10 text-destructive border border-destructive/20">
        <XCircle className="size-8" aria-hidden="true" />
      </div>

      <div className="mt-6 text-center">
        <h2 className="text-2xl font-semibold tracking-tight text-destructive">
          {t("order.payment.failure.title")}
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          {t("order.payment.failure.description")}
        </p>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link href="/dashboard/user/orders">
            <Button className="w-full sm:w-auto">
              {t("order.payment.viewOrders")}
            </Button>
          </Link>
          <Button
            type="button"
            variant="outline"
            onClick={() => router.replace("/harvest-batches")}
            className="w-full sm:w-auto"
          >
            <Minus className="size-4" aria-hidden="true" />
            {t("order.payment.retry")}
          </Button>
        </div>

        <Badge variant="outline" className="mt-8">
          {t("order.payment.statusFailed")}
        </Badge>
      </div>
    </section>
  )
}
