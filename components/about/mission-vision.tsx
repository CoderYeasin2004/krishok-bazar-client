"use client"

import type { ComponentType } from "react"
import { Eye, Target, type LucideIcon } from "lucide-react"
import { MotionConfig, motion, type Variants } from "motion/react"

import { useTranslation } from "@/components/language-provider"
import type { TranslationKey } from "@/lib/i18n"

import { SectionHeading } from "./section-heading"
import {
  SeedlingHandsArt,
  VisionGlobeArt,
} from "./illustrations/feature-art"

const easeOut: [number, number, number, number] = [0.22, 1, 0.36, 1]

const pillars: {
  titleKey: TranslationKey
  descriptionKey: TranslationKey
  icon: LucideIcon
  Art: ComponentType<{ className?: string }>
}[] = [
  {
    titleKey: "about.mission.title",
    descriptionKey: "about.mission.description",
    icon: Target,
    Art: SeedlingHandsArt,
  },
  {
    titleKey: "about.vision.title",
    descriptionKey: "about.vision.description",
    icon: Eye,
    Art: VisionGlobeArt,
  },
]

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.14, delayChildren: 0.08 } },
}

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.58, ease: easeOut },
  },
  hover: {
    y: -6,
    transition: { type: "spring", stiffness: 340, damping: 26, mass: 0.7 },
  },
}

function MissionVision() {
  const { t } = useTranslation()

  return (
    <MotionConfig reducedMotion="user">
      <section
        aria-labelledby="mission-vision-heading"
        className="relative isolate pt-8 pb-12 sm:pt-10 sm:pb-14 lg:pt-10 lg:pb-14"
      >
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.55, ease: easeOut }}
          >
            <SectionHeading
              id="mission-vision-heading"
              title={
                <>
                  {t("about.missionVision.titleLead")}{" "}
                  <span className="text-primary">
                    {t("about.missionVision.titleAccent")}
                  </span>
                </>
              }
            />
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="mt-9 grid gap-5 md:grid-cols-2 lg:mt-11"
          >
            {pillars.map((pillar) => {
              const Icon = pillar.icon
              const Art = pillar.Art

              return (
                <motion.article
                  key={pillar.titleKey}
                  variants={cardVariants}
                  whileHover="hover"
                  className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-border/70 bg-linear-to-br from-accent/75 via-card to-card p-4 shadow-sm shadow-primary/5 transition-[border-color,box-shadow] duration-300 hover:border-primary/25 hover:shadow-xl hover:shadow-primary/10 sm:flex-row sm:items-stretch sm:gap-5 sm:p-5 md:flex-col md:gap-0 md:p-4 lg:flex-row lg:gap-5 lg:p-5"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-16 -bottom-16 size-48 rounded-full bg-chart-2/10 blur-2xl transition-opacity duration-300 group-hover:opacity-100 sm:opacity-70"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-primary/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />

                  <div className="relative shrink-0 overflow-hidden rounded-[1.35rem] border border-primary/10 bg-linear-to-br from-accent via-chart-3/20 to-secondary sm:w-[42%] md:w-full lg:w-[42%]">
                    <Art className="h-full w-full transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.04]" />
                  </div>

                  <div className="relative flex flex-1 flex-col justify-center px-1 py-5 sm:py-2 sm:pr-4 md:py-5 md:pr-1 lg:py-2 lg:pr-4">
                    <div className="flex items-center gap-3">
                      <motion.span
                        className="inline-flex size-10 shrink-0 items-center justify-center rounded-2xl border border-primary/15 bg-accent text-primary shadow-sm shadow-primary/10 sm:size-11"
                        whileHover={{ rotate: -6, scale: 1.06 }}
                        transition={{ type: "spring", stiffness: 380, damping: 22 }}
                      >
                        <Icon className="size-5" aria-hidden="true" />
                      </motion.span>
                      <h3 className="text-xl font-bold tracking-[-0.02em] text-foreground sm:text-2xl">
                        {t(pillar.titleKey)}
                      </h3>
                    </div>
                    <p className="mt-3.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
                      {t(pillar.descriptionKey)}
                    </p>
                  </div>
                </motion.article>
              )
            })}
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  )
}

export { MissionVision }
