"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import { Minus } from "lucide-react"
import { useTranslation } from "@/components/language-provider"

export default function PaymentCancelPage() {
  const { t } = useTranslation()
  const router = useRouter()

  return (
    <section className="mx-auto max-w-md px-4 py-12 sm:px-6 lg:py-16">
      <div className="flex size-16 shrink-0 items-center justify-center rounded-full bg-amber-500/10 text-amber-700 border border-amber-500/20">
        <Minus className="size-8" aria-hidden="true" />
      </div>

      <div className="mt-6 text-center">
        <h2 className="text-2xl font-semibold tracking-tight text-foreground">
          {t("order.payment.cancel.title")}
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          {t("order.payment.cancel.description")}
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
      </div>
    </section>
  )
}
