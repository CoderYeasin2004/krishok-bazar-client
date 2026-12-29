"use client"

import type { LucideIcon } from "lucide-react"
import { useTranslation } from "@/components/language-provider"
import { motion, type Variants } from "motion/react"

import { Card, CardContent } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"

const easeOut: [number, number, number, number] = [0.22, 1, 0.36, 1]

const countFormatter = new Intl.NumberFormat("en-US")

const bdtFormatter = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 0,
})

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: easeOut },
  },
}

type UserStatCardFormat = "count" | "weight" | "currency"

type UserStatCardProps = {
  label: string
  icon: LucideIcon
  value: number | null
  format: UserStatCardFormat
  /** Secondary line rendered only when real data is available. */
  hint?: string | null
  isLoading?: boolean
}

function formatValue(value: number, format: UserStatCardFormat, language: string) {
  const locale = language === "bn" ? "bn-BD" : "en-US"
  const countFormatter = new Intl.NumberFormat(locale)
  const bdtFormatter = new Intl.NumberFormat(locale, {
    maximumFractionDigits: 0,
  })

  if (format === "currency") {
    return `৳${bdtFormatter.format(value)}`
  }

  if (format === "weight") {
    return `${countFormatter.format(value)} ${language === "bn" ? "কেজি" : "kg"}`
  }

  return countFormatter.format(value)
}

function UserStatCard({
  label,
  icon: Icon,
  value,
  format,
  hint = null,
  isLoading = false,
}: UserStatCardProps) {
  const { t, language } = useTranslation()

  const hasValue = value !== null
  const displayValue = hasValue ? formatValue(value, format, language) : null

  return (
    <motion.div variants={cardVariants} className="h-full">
      <Card className="relative h-full overflow-hidden rounded-2xl border-0 shadow-sm ring-1 shadow-primary/5 ring-border/70 transition-shadow duration-300 [--card-spacing:--spacing(5)] hover:shadow-md hover:shadow-primary/10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-10 -right-8 size-28 rounded-full bg-primary/5 blur-2xl"
        />

        <CardContent className="relative flex flex-col gap-4">
          <div className="flex items-start justify-between gap-3">
            <p className="text-sm font-medium text-muted-foreground">{label}</p>
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/10">
              <Icon className="size-[1.125rem]" aria-hidden="true" />
            </span>
          </div>

          <div className="flex flex-col gap-1">
            {isLoading ? (
              <>
                <Skeleton className="h-8 w-24 rounded-lg" />
                <Skeleton className="h-3 w-20 rounded-md" />
              </>
            ) : hasValue ? (
              <>
                <p className="text-2xl font-semibold tracking-tight text-foreground tabular-nums sm:text-[1.75rem]">
                  {displayValue}
                </p>
                {hint ? (
                  <p className="text-xs font-medium text-muted-foreground">
                    {hint}
                  </p>
                ) : null}
              </>
            ) : (
              <>
                <p
                  className="text-2xl font-semibold tracking-tight text-muted-foreground/50 tabular-nums sm:text-[1.75rem]"
                  aria-label="No data available"
                >
                  —
                </p>
                 <p className="text-xs font-medium text-muted-foreground/80">
                   {t("dashboard.user.noData")}
                 </p>
              </>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}

export { UserStatCard }
export type { UserStatCardProps }
