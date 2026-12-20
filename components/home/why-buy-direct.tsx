"use client"

import {
  BadgeDollarSign,
  Handshake,
  ScanSearch,
  Sprout,
  type LucideIcon,
} from "lucide-react"
import { MotionConfig, motion, type Variants } from "motion/react"

import { useTranslation } from "@/components/language-provider"
import type { TranslationKey } from "@/lib/i18n"

const easeOut: [number, number, number, number] = [0.22, 1, 0.36, 1]

const benefits: {
  titleKey: TranslationKey
  descriptionKey: TranslationKey
  icon: LucideIcon
}[] = [
  {
    titleKey: "home.why.direct.title",
    descriptionKey: "home.why.direct.description",
    icon: Handshake,
  },
  {
    titleKey: "home.why.fair.title",
    descriptionKey: "home.why.fair.description",
    icon: BadgeDollarSign,
  },
  {
    titleKey: "home.why.fresh.title",
    descriptionKey: "home.why.fresh.description",
    icon: Sprout,
  },
  {
    titleKey: "home.why.transparent.title",
    descriptionKey: "home.why.transparent.description",
    icon: ScanSearch,
  },
]

const sectionVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.04 },
  },
}

const headerVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: easeOut },
  },
}

const gridVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.09, delayChildren: 0.06 },
  },
}

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 28, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.55, ease: easeOut },
  },
  hover: {
    y: -6,
    transition: { type: "spring", stiffness: 360, damping: 26, mass: 0.7 },
  },
}

const iconVariants: Variants = {
  hidden: { opacity: 0, y: 6, scale: 0.8, rotate: -8 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    rotate: 0,
    transition: { duration: 0.4, ease: easeOut },
  },
  hover: {
    y: -2,
    scale: 1.08,
    rotate: -5,
    transition: { type: "spring", stiffness: 420, damping: 22, mass: 0.55 },
  },
}

function WhyBuyDirect() {
  const { t } = useTranslation()

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="why-buy-direct"
        aria-labelledby="why-buy-direct-heading"
        className="relative isolate overflow-hidden border-t border-border/70 bg-background"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
        >
          <div className="absolute -top-32 left-1/2 h-72 w-[52rem] -translate-x-1/2 rounded-[100%] bg-primary/5 blur-3xl dark:bg-primary/10" />
          <div className="absolute right-0 bottom-0 size-72 translate-x-1/3 rounded-full bg-chart-5/10 blur-3xl" />
          <div className="absolute -bottom-24 -left-20 size-72 rounded-full bg-chart-2/5 blur-3xl dark:bg-chart-2/10" />
        </div>

        <motion.div
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="mx-auto max-w-7xl px-4 pt-16 pb-2 sm:px-6 sm:pt-20 sm:pb-4 lg:px-8 lg:pt-24 lg:pb-6"
        >
          <motion.div
            variants={headerVariants}
            className="mx-auto max-w-2xl text-center"
          >
            <p className="inline-flex items-center gap-2 rounded-full border border-primary/10 bg-accent px-3.5 py-1.5 text-xs font-medium tracking-wide text-accent-foreground">
              <Handshake className="size-3.5" aria-hidden="true" />
              {t("home.why.badge")}
            </p>
            <h2
              id="why-buy-direct-heading"
              className="mt-5 text-3xl leading-[1.1] font-semibold tracking-[-0.035em] text-foreground sm:text-4xl lg:text-[2.75rem]"
            >
              {t("home.why.titleLead")}{" "}
              <span className="text-primary">{t("home.why.titleAccent")}</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {t("home.why.description")}
            </p>
          </motion.div>

          <motion.div
            variants={gridVariants}
            className="mt-12 grid gap-4 sm:mt-14 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-5"
          >
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon

              return (
                <motion.article
                  key={benefit.titleKey}
                  variants={cardVariants}
                  whileHover="hover"
                  className="group relative flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-border/80 bg-card p-6 shadow-sm shadow-primary/5 transition-[border-color,box-shadow] duration-300 ease-out hover:border-primary/30 hover:shadow-xl hover:shadow-primary/10 sm:p-7 dark:hover:border-primary/30"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-primary/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-10 -bottom-12 size-32 rounded-full bg-accent/70 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
                  />

                  <div className="relative flex items-start justify-between gap-4">
                    <motion.span
                      variants={iconVariants}
                      className="inline-flex size-12 shrink-0 items-center justify-center rounded-2xl border border-primary/10 bg-accent text-primary shadow-sm shadow-primary/5 dark:border-primary/20"
                    >
                      <Icon className="size-5" aria-hidden="true" />
                    </motion.span>
                    <span
                      aria-hidden="true"
                      className="text-[0.6875rem] font-semibold tracking-[0.2em] text-muted-foreground/60 tabular-nums transition-colors duration-300 group-hover:text-primary/70"
                    >
                      0{index + 1}
                    </span>
                  </div>

                  <div className="relative mt-6 flex flex-1 flex-col">
                    <h3 className="text-base font-semibold tracking-[-0.01em] text-foreground sm:text-lg">
                      {t(benefit.titleKey)}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      {t(benefit.descriptionKey)}
                    </p>
                    <span
                      aria-hidden="true"
                      className="mt-6 block h-px w-10 origin-left bg-primary/40 transition-transform duration-300 ease-out group-hover:scale-x-150"
                    />
                  </div>
                </motion.article>
              )
            })}
          </motion.div>
        </motion.div>
      </section>
    </MotionConfig>
  )
}

export { WhyBuyDirect }
