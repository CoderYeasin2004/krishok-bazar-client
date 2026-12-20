"use client"

import type { ComponentType } from "react"
import {
  CalendarDays,
  Leaf,
  ShoppingBasket,
  Sprout,
  Store,
  Truck,
  type LucideIcon,
} from "lucide-react"
import { MotionConfig, motion, useReducedMotion, type Variants } from "motion/react"

import { useTranslation } from "@/components/language-provider"
import type { TranslationKey } from "@/lib/i18n"

import { SectionHeading } from "./section-heading"
import {
  FarmerStageArt,
  HarvestStageArt,
} from "./illustrations/ecosystem-farmer"
import {
  BuyerStageArt,
  DeliveryStageArt,
  MarketStageArt,
} from "./illustrations/ecosystem-market"

const easeOut: [number, number, number, number] = [0.22, 1, 0.36, 1]

const stages: {
  titleKey: TranslationKey
  icon: LucideIcon
  Art: ComponentType<{ className?: string }>
}[] = [
  {
    titleKey: "about.ecosystem.farmer",
    icon: Sprout,
    Art: FarmerStageArt,
  },
  {
    titleKey: "about.ecosystem.harvestBatch",
    icon: CalendarDays,
    Art: HarvestStageArt,
  },
  {
    titleKey: "about.ecosystem.krishokBazar",
    icon: Store,
    Art: MarketStageArt,
  },
  {
    titleKey: "about.ecosystem.buyer",
    icon: ShoppingBasket,
    Art: BuyerStageArt,
  },
  {
    titleKey: "about.ecosystem.delivery",
    icon: Truck,
    Art: DeliveryStageArt,
  },
]

const listVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.11, delayChildren: 0.08 } },
}

const stageVariants: Variants = {
  hidden: { opacity: 0, y: 26, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: easeOut },
  },
}

function HorizontalFlowArrow({
  className,
  reduce,
}: {
  className?: string
  reduce: boolean | null
}) {
  return (
    <svg
      viewBox="0 0 56 36"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path
        d="M3 21C15 9 31 7 45 18"
        stroke="currentColor"
        strokeWidth="3.6"
        strokeLinecap="round"
        opacity="0.2"
      />
      <motion.path
        d="M3 21C15 9 31 7 45 18"
        stroke="currentColor"
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeDasharray="7 11"
        animate={reduce ? undefined : { strokeDashoffset: [0, -18] }}
        transition={{ duration: 1.15, repeat: Infinity, ease: "linear" }}
      />
      <path
        d="M40 10L48 18.5L37 22"
        stroke="currentColor"
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function VerticalFlowArrow({
  className,
  reduce,
}: {
  className?: string
  reduce: boolean | null
}) {
  return (
    <svg
      viewBox="0 0 36 44"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path
        d="M18 4C8 14 8 28 18 38"
        stroke="currentColor"
        strokeWidth="3.4"
        strokeLinecap="round"
        opacity="0.2"
      />
      <motion.path
        d="M18 4C8 14 8 28 18 38"
        stroke="currentColor"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeDasharray="6 10"
        animate={reduce ? undefined : { strokeDashoffset: [0, -16] }}
        transition={{ duration: 1.1, repeat: Infinity, ease: "linear" }}
      />
      <path
        d="M11 31L18 39L25 30"
        stroke="currentColor"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function Ecosystem() {
  const shouldReduceMotion = useReducedMotion()
  const { t } = useTranslation()

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="ecosystem"
        aria-labelledby="ecosystem-heading"
        className="relative isolate overflow-hidden pt-14 pb-6 sm:pt-16 sm:pb-8 lg:pt-20 lg:pb-8"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
        >
          <div className="absolute -top-24 left-1/2 h-72 w-[54rem] -translate-x-1/2 rounded-[100%] bg-chart-2/5 blur-3xl dark:bg-chart-2/10" />
          <div className="absolute top-1/3 -left-24 size-72 rounded-full bg-chart-5/10 blur-3xl" />
          <div className="absolute -right-20 bottom-0 size-72 rounded-full bg-primary/5 blur-3xl dark:bg-primary/10" />
        </div>

        <div className="mx-auto w-full max-w-[86rem] px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.55, ease: easeOut }}
          >
            <SectionHeading
              id="ecosystem-heading"
              title={
                <>
                  {t("about.ecosystem.titleLead")}{" "}
                  <span className="text-primary">
                    {t("about.ecosystem.titleAccent")}
                  </span>
                </>
              }
              description={t("about.ecosystem.description")}
            />
          </motion.div>

          {/* illustrated ecosystem panel */}
          <div className="relative mt-10 overflow-hidden rounded-[2rem] border border-border/70 bg-linear-to-b from-accent/70 via-card to-secondary/80 shadow-xl shadow-primary/5 sm:mt-12 sm:rounded-[2.25rem] dark:from-accent/60 dark:via-card dark:to-secondary/70">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
              <div className="absolute inset-0 bg-linear-to-b from-chart-3/10 via-transparent to-chart-2/15" />
              <div className="absolute top-6 right-[14%] size-24 rounded-full bg-chart-5/25 blur-2xl" />
              <div className="absolute top-10 left-[10%] h-10 w-28 rounded-full bg-card/60 blur-2xl" />
              <div className="absolute -bottom-16 left-1/2 h-56 w-[125%] -translate-x-1/2 rounded-[100%] bg-chart-2/15 blur-2xl" />
              <svg
                viewBox="0 0 1200 200"
                preserveAspectRatio="none"
                className="absolute inset-x-0 bottom-0 h-40 w-full opacity-70 sm:h-48"
              >
                <path
                  d="M0 128C160 88 300 118 460 98C640 76 780 124 960 98C1080 82 1150 94 1200 88V200H0Z"
                  className="fill-chart-2/20"
                />
                <path
                  d="M0 158C220 128 420 156 640 138C860 120 1040 154 1200 134V200H0Z"
                  className="fill-chart-2/15"
                />
              </svg>
              <div className="absolute inset-x-0 bottom-0 h-16 bg-linear-to-t from-background/30 to-transparent" />
            </div>

            {/* floating leaves */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10">
              <motion.span
                className="absolute top-5 left-[6%] text-chart-2/50 sm:top-8 sm:left-[8%]"
                animate={
                  shouldReduceMotion
                    ? undefined
                    : { y: [0, -9, 0], rotate: [0, 14, 0], opacity: [0.5, 0.85, 0.5] }
                }
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              >
                <Leaf className="size-5 sm:size-6" />
              </motion.span>
              <motion.span
                className="absolute top-10 right-[7%] text-chart-2/45"
                animate={
                  shouldReduceMotion
                    ? undefined
                    : { y: [0, 10, 0], rotate: [0, -16, 0], opacity: [0.45, 0.8, 0.45] }
                }
                transition={{ duration: 7, delay: 0.8, repeat: Infinity, ease: "easeInOut" }}
              >
                <Leaf className="size-5 -scale-x-100 sm:size-6" />
              </motion.span>
            </div>

            <div className="relative px-4 pt-8 pb-8 sm:px-6 sm:pt-10 lg:px-8 lg:pt-12 lg:pb-10">
              <motion.ol
                variants={listVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.12 }}
                className="grid grid-cols-1 gap-3 lg:grid-cols-5 lg:gap-2"
              >
                {stages.map((stage, index) => {
                  const Icon = stage.icon
                  const Art = stage.Art

                  return (
                    <motion.li
                      key={stage.titleKey}
                      variants={stageVariants}
                      className="group relative flex flex-col items-center"
                    >
                      <div className="relative w-40 sm:w-48 lg:w-full lg:max-w-[14rem]">
                        <div
                          aria-hidden="true"
                          className="absolute inset-x-3 top-6 bottom-5 rounded-[50%] bg-chart-2/10 blur-2xl transition-opacity duration-300 group-hover:opacity-100 lg:opacity-70"
                        />
                        <motion.div
                          animate={
                            shouldReduceMotion
                              ? undefined
                              : { y: [0, -5, 0] }
                          }
                          transition={{
                            duration: 4.4 + index * 0.35,
                            delay: index * 0.32,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }}
                          className="relative transition-[scale] duration-300 ease-out motion-safe:group-hover:scale-[1.04]"
                        >
                          <Art className="w-full" />
                        </motion.div>
                      </div>

                      <span className="relative z-10 -mt-2 inline-flex items-center gap-1.5 rounded-full border border-border/80 bg-card/95 px-3.5 py-1.5 text-xs font-semibold text-foreground shadow-md shadow-primary/10 backdrop-blur-sm sm:text-[0.8125rem]">
                        <span className="flex size-5 items-center justify-center rounded-full bg-accent text-primary">
                          <Icon className="size-3" aria-hidden="true" />
                        </span>
                        {t(stage.titleKey)}
                      </span>

                      {index < stages.length - 1 ? (
                        <>
                          <HorizontalFlowArrow
                            reduce={shouldReduceMotion}
                            className="absolute top-[38%] right-0 z-20 hidden w-14 translate-x-1/2 text-chart-2 lg:block"
                          />
                          <VerticalFlowArrow
                            reduce={shouldReduceMotion}
                            className="mt-1 h-9 w-8 text-chart-2 lg:hidden"
                          />
                        </>
                      ) : null}
                    </motion.li>
                  )
                })}
              </motion.ol>
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  )
}

export { Ecosystem }
