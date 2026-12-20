"use client"

import type { ComponentType } from "react"
import { MotionConfig, motion, useReducedMotion, type Variants } from "motion/react"

import { useTranslation } from "@/components/language-provider"
import type { TranslationKey } from "@/lib/i18n"

import { SectionHeading } from "./section-heading"
import {
  ChooseHarvestArt,
  ParcelArt,
  PayArt,
  WeighArt,
} from "./illustrations/step-art"

const easeOut: [number, number, number, number] = [0.22, 1, 0.36, 1]

const steps: {
  titleKey: TranslationKey
  Art: ComponentType<{ className?: string }>
}[] = [
  { titleKey: "about.how.choose", Art: ChooseHarvestArt },
  { titleKey: "about.how.preorder", Art: WeighArt },
  { titleKey: "about.how.pay", Art: PayArt },
  { titleKey: "about.how.delivery", Art: ParcelArt },
]

const gridVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.06 } },
}

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 26, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.55, ease: easeOut },
  },
}

function StepConnector({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 28"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path
        d="M3 20C11 7 24 6 33 14"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeDasharray="2 6"
      />
      <path d="M27 14C28.5 9 33 7.5 38 8.5C37 13.5 32 16 27 14Z" fill="currentColor" />
    </svg>
  )
}

function HowItWorks() {
  const shouldReduceMotion = useReducedMotion()
  const { t } = useTranslation()

  return (
    <MotionConfig reducedMotion="user">
      <section
        aria-labelledby="how-it-works-heading"
        className="relative isolate overflow-hidden pt-8 pb-12 sm:pt-10 sm:pb-14 lg:pt-10 lg:pb-14"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
        >
          <div className="absolute top-1/2 left-1/2 h-64 w-[60rem] -translate-x-1/2 -translate-y-1/2 rounded-[100%] bg-chart-5/10 blur-3xl" />
        </div>

        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.55, ease: easeOut }}
          >
            <SectionHeading
              id="how-it-works-heading"
              title={t("about.how.title")}
              description={t("about.how.description")}
            />
          </motion.div>

          <motion.ol
            variants={gridVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 sm:gap-6 lg:mt-14 lg:grid-cols-4 lg:gap-8"
          >
            {steps.map((step, index) => {
              const Art = step.Art

              return (
                <motion.li key={step.titleKey} variants={cardVariants} className="relative h-full">
                  <motion.article
                    whileHover={{ y: -6 }}
                    transition={{ type: "spring", stiffness: 340, damping: 26, mass: 0.7 }}
                    className="group relative flex h-full flex-col items-center rounded-[1.6rem] border border-border/70 bg-card px-4 pt-9 pb-6 text-center shadow-lg shadow-primary/10 transition-[border-color,box-shadow] duration-300 hover:border-primary/25 hover:shadow-xl hover:shadow-primary/15"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute -top-3.5 left-1/2 inline-flex size-8 -translate-x-1/2 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground shadow-md shadow-primary/25 ring-4 ring-background"
                    >
                      {index + 1}
                    </span>

                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-6 top-6 h-24 rounded-[50%] bg-chart-2/10 blur-2xl transition-opacity duration-300 group-hover:opacity-100 sm:opacity-70"
                    />

                    <motion.div
                      animate={
                        shouldReduceMotion
                          ? undefined
                          : { y: [0, -4, 0] }
                      }
                      transition={{
                        duration: 4 + index * 0.4,
                        delay: index * 0.3,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="relative w-36 sm:w-40"
                    >
                      <Art className="h-auto w-full transition-transform duration-300 ease-out motion-safe:group-hover:scale-[1.05]" />
                    </motion.div>

                    <h3 className="relative mt-4 max-w-[13rem] text-balance text-[0.9375rem] leading-snug font-semibold tracking-[-0.01em] text-foreground sm:text-base">
                      {t(step.titleKey)}
                    </h3>
                  </motion.article>

                  {index < steps.length - 1 ? (
                    <StepConnector className="pointer-events-none absolute top-[42%] -right-8 z-20 hidden h-7 w-8 text-primary/55 lg:block" />
                  ) : null}
                </motion.li>
              )
            })}
          </motion.ol>
        </div>
      </section>
    </MotionConfig>
  )
}

export { HowItWorks }
