"use client"

import type { ComponentType } from "react"
import { MotionConfig, motion, useReducedMotion, type Variants } from "motion/react"

import { SectionHeading } from "./section-heading"
import {
  FairScaleIcon,
  FarmersIcon,
  LeafPairIcon,
  ShieldCheckIcon,
} from "./illustrations/feature-art"

const easeOut: [number, number, number, number] = [0.22, 1, 0.36, 1]

const reasons: {
  title: string
  description: string
  Art: ComponentType<{ className?: string }>
}[] = [
  {
    title: "Direct from Farmers",
    description: "Buy directly from farmer groups.",
    Art: FarmersIcon,
  },
  {
    title: "Fair Pricing",
    description: "Get the best price.",
    Art: FairScaleIcon,
  },
  {
    title: "Fresh Harvest",
    description: "Enjoy farm-fresh produce.",
    Art: LeafPairIcon,
  },
  {
    title: "Transparent Sourcing",
    description: "Know where your food comes from.",
    Art: ShieldCheckIcon,
  },
]

const gridVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.06 } },
}

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 24, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.55, ease: easeOut },
  },
}

function WhyChoose() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <MotionConfig reducedMotion="user">
      <section
        aria-labelledby="why-choose-heading"
        className="relative isolate overflow-hidden pt-8 pb-12 sm:pt-10 sm:pb-14 lg:pt-10 lg:pb-16"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
        >
          <div className="absolute top-1/2 left-1/2 h-72 w-[56rem] -translate-x-1/2 -translate-y-1/2 rounded-[100%] bg-primary/5 blur-3xl dark:bg-primary/10" />
        </div>

        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.55, ease: easeOut }}
          >
            <SectionHeading
              id="why-choose-heading"
              title="Why Choose Krishok Bazar"
            />
          </motion.div>

          <motion.ul
            variants={gridVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4 lg:gap-5"
          >
            {reasons.map((reason, index) => {
              const Art = reason.Art

              return (
                <motion.li key={reason.title} variants={cardVariants} className="h-full">
                  <motion.article
                    whileHover={{ y: -6 }}
                    transition={{ type: "spring", stiffness: 340, damping: 26, mass: 0.7 }}
                    className="group relative flex h-full flex-col items-center overflow-hidden rounded-[1.5rem] border border-border/70 bg-linear-to-b from-card to-card/70 px-5 py-7 text-center shadow-sm shadow-primary/5 transition-[border-color,box-shadow] duration-300 hover:border-primary/25 hover:shadow-xl hover:shadow-primary/10"
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-12 left-1/2 size-32 -translate-x-1/2 rounded-full bg-chart-2/10 blur-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-6 top-0 h-px bg-linear-to-r from-transparent via-primary/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    />

                    <motion.div
                      animate={
                        shouldReduceMotion
                          ? undefined
                          : { y: [0, -4, 0] }
                      }
                      transition={{
                        duration: 4.2 + index * 0.4,
                        delay: index * 0.35,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="relative size-16 transition-transform duration-300 ease-out motion-safe:group-hover:scale-[1.06] sm:size-[4.5rem]"
                    >
                      <Art className="size-full" />
                    </motion.div>

                    <h3 className="relative mt-4 text-base font-semibold tracking-[-0.01em] text-foreground">
                      {reason.title}
                    </h3>
                    <p className="relative mt-1.5 max-w-[14rem] text-sm leading-relaxed text-muted-foreground">
                      {reason.description}
                    </p>
                  </motion.article>
                </motion.li>
              )
            })}
          </motion.ul>
        </div>
      </section>
    </MotionConfig>
  )
}

export { WhyChoose }
