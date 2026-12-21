"use client"

import { TrendingUp } from "lucide-react"
import { motion } from "motion/react"
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts"

import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import { Skeleton } from "@/components/ui/skeleton"
import type { RevenueDataPoint } from "@/lib/types/admin"

import { formatBdt } from "./format"

const easeOut: [number, number, number, number] = [0.22, 1, 0.36, 1]

const chartConfig = {
  revenue: {
    label: "Revenue",
    color: "var(--chart-1)",
  },
} satisfies ChartConfig

type RevenueAnalyticsChartProps = {
  data: RevenueDataPoint[] | null
  isLoading?: boolean
  error?: string | null
}

function RevenueChartEmptyState({ message }: { message?: string | null }) {
  return (
    <div className="flex h-[280px] flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-border/80 bg-muted/20 px-6 text-center sm:h-[320px]">
      <span className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/10">
        <TrendingUp className="size-5" aria-hidden="true" />
      </span>
      <div className="max-w-sm">
        <p className="text-sm font-medium text-foreground">
          No revenue data available
        </p>
        <p className="mt-1 text-sm text-muted-foreground">
          {message ??
            "Revenue analytics will appear here once transactions are recorded."}
        </p>
      </div>
    </div>
  )
}

function RevenueAnalyticsChart({
  data,
  isLoading = false,
  error = null,
}: RevenueAnalyticsChartProps) {
  const hasData = Boolean(data && data.length > 0)

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: easeOut, delay: 0.12 }}
    >
      <Card className="rounded-2xl border-0 shadow-sm ring-1 shadow-primary/5 ring-border/70 [--card-spacing:--spacing(5)]">
        <CardHeader className="gap-1">
          <CardTitle className="text-base font-semibold">
            Revenue Analytics
          </CardTitle>
          <CardDescription>
            Revenue collected over time, in Bangladeshi Taka.
          </CardDescription>
          <CardAction>
            <Badge variant="secondary" className="font-medium">
              BDT
            </Badge>
          </CardAction>
        </CardHeader>

        <CardContent>
          {isLoading ? (
            <div className="flex flex-col gap-4">
              <Skeleton className="h-[240px] w-full rounded-xl sm:h-[280px]" />
              <div className="flex items-center gap-4">
                <Skeleton className="h-3 w-16 rounded-md" />
                <Skeleton className="h-3 w-10 rounded-md" />
                <Skeleton className="h-3 w-12 rounded-md" />
              </div>
            </div>
          ) : hasData ? (
            <ChartContainer
              config={chartConfig}
              className="aspect-auto h-[280px] w-full sm:h-[320px]"
            >
              <AreaChart
                data={data ?? []}
                margin={{ top: 8, right: 8, bottom: 0, left: 0 }}
                accessibilityLayer
              >
                <defs>
                  <linearGradient
                    id="adminRevenueFill"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop
                      offset="5%"
                      stopColor="var(--color-revenue)"
                      stopOpacity={0.32}
                    />
                    <stop
                      offset="95%"
                      stopColor="var(--color-revenue)"
                      stopOpacity={0.02}
                    />
                  </linearGradient>
                </defs>

                <CartesianGrid
                  vertical={false}
                  strokeDasharray="4 4"
                  className="stroke-border/60"
                />
                <XAxis
                  dataKey="period"
                  tickLine={false}
                  axisLine={false}
                  tickMargin={10}
                  minTickGap={24}
                />
                <YAxis
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                  width={64}
                  tickFormatter={(value: number) =>
                    formatBdt(value, { compact: true })
                  }
                />
                <ChartTooltip
                  cursor={false}
                  content={
                    <ChartTooltipContent
                      indicator="line"
                      formatter={(value) => formatBdt(Number(value))}
                    />
                  }
                />
                <Area
                  dataKey="revenue"
                  name="Revenue"
                  type="monotone"
                  stroke="var(--color-revenue)"
                  strokeWidth={2}
                  fill="url(#adminRevenueFill)"
                  activeDot={{ r: 4, strokeWidth: 2 }}
                />
              </AreaChart>
            </ChartContainer>
          ) : (
            <RevenueChartEmptyState message={error} />
          )}
        </CardContent>
      </Card>
    </motion.div>
  )
}

export { RevenueAnalyticsChart }
export type { RevenueAnalyticsChartProps }
