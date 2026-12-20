"use client"

import Link from "next/link"
import { ArrowRight, Leaf } from "lucide-react"
import { MotionConfig, motion, useReducedMotion, type Variants } from "motion/react"

import { Button } from "@/components/ui/button"
import { useTranslation } from "@/components/language-provider"

import { HeroLandscape } from "./illustrations/hero-landscape"

const easeOut: [number, number, number, number] = [0.22, 1, 0.36, 1]

const contentVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.08 } },
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.62, ease: easeOut },
  },
}

const driftLeaves = [
  {
    className: "top-[16%] right-[24%] size-7 text-[#b7f0a4]/70",
    duration: 7.5,
    delay: 0.4,
    drift: -18,
    rotate: 24,
    blur: false,
  },
  {
    className: "bottom-[20%] left-[52%] size-5 text-[#d7f5c8]/60",
    duration: 9,
    delay: 1.4,
    drift: 22,
    rotate: -18,
    blur: true,
  },
  {
    className: "top-[32%] right-[7%] size-6 text-[#9fe08d]/55",
    duration: 8.2,
    delay: 2.1,
    drift: -14,
    rotate: -12,
    blur: false,
  },
] as const

function LeafShape({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" focusable="false" className={className}>
      <path d="M27 4C14 4 6 11 6 20C6 22 7 24.5 8.5 26C18 26 27 18 27 4Z" fill="currentColor" />
      <path d="M8 27C12 20 17 15 23 10" stroke="#0b1f14" strokeWidth="1.6" strokeLinecap="round" opacity="0.45" />
    </svg>
  )
}

function AboutHero() {
  const shouldReduceMotion = useReducedMotion()
  const { t } = useTranslation()

  return (
    <MotionConfig reducedMotion="user">
      <section
        aria-labelledby="about-hero-heading"
        className="relative isolate overflow-hidden bg-[#0b1f14]"
      >
        {/* animated countryside scene */}
        <div aria-hidden="true" className="absolute inset-0 -z-20 overflow-hidden">
          <motion.div
            className="absolute inset-[-3%]"
            animate={
              shouldReduceMotion
                ? undefined
                : { scale: [1, 1.055, 1], x: ["0%", "-1.2%", "0%"] }
            }
            transition={{ duration: 34, repeat: Infinity, ease: "easeInOut" }}
          >
            <HeroLandscape className="size-full" />
          </motion.div>
        </div>

        {/* overlays */}
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[#06140d]/40" />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-linear-to-r from-[#05130c]/95 via-[#06150e]/70 to-[#06150e]/10"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 -z-10 h-28 bg-linear-to-t from-background via-background/40 to-transparent"
        />

        {/* drifting leaves */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          {driftLeaves.map((leaf, index) => (
            <motion.span
              key={index}
              className={`absolute ${leaf.className}`}
              initial={{ opacity: 0, y: 10 }}
              animate={
                shouldReduceMotion
                  ? { opacity: 0.6 }
                  : {
                      opacity: [0, 0.9, 0.6, 0.9, 0],
                      y: [12, -14, -44, -72, -104],
                      x: [0, leaf.drift * 0.4, leaf.drift, leaf.drift * 0.5, leaf.drift * 1.4],
                      rotate: [0, leaf.rotate, leaf.rotate * 1.6, leaf.rotate * 0.6, leaf.rotate * 2],
                    }
              }
              transition={{
                duration: leaf.duration,
                delay: leaf.delay,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <LeafShape className={`size-full ${leaf.blur ? "blur-[1px]" : ""}`} />
            </motion.span>
          ))}
        </div>

        <div className="relative mx-auto flex min-h-[34rem] w-full max-w-[86rem] items-center px-4 py-16 sm:px-6 sm:py-20 lg:min-h-[40rem] lg:px-8">
          <motion.div
            variants={contentVariants}
            initial="hidden"
            animate="visible"
            className="max-w-2xl"
          >
            <motion.div variants={itemVariants}>
              <p className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-xs font-medium tracking-wide text-[#e6f8dd] backdrop-blur-md">
                <Leaf className="size-3.5 text-[#b7f0a4]" aria-hidden="true" />
                {t("about.hero.badge")}
              </p>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              id="about-hero-heading"
              className="mt-5 text-balance text-4xl leading-[1.04] font-bold tracking-[-0.045em] text-[#f8faf3] sm:text-5xl lg:text-6xl xl:text-[4.2rem]"
            >
              {t("about.hero.titleLead")}
              <br />
              <span className="text-[#b7f0a4]">
                {t("about.hero.titleAccent")}
              </span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="mt-5 max-w-xl text-base leading-relaxed text-[#e4eddc]/90 sm:text-lg"
            >
              {t("about.hero.description")}
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <Button
                nativeButton={false}
                render={<Link href="/harvest-batches" />}
                className="h-11 rounded-full bg-[#2f9e4f] px-6 text-sm font-semibold text-white shadow-lg shadow-black/25 transition-all duration-200 ease-out hover:bg-[#38b45c] motion-safe:hover:scale-[1.02] motion-safe:active:scale-[0.98]"
              >
                {t("about.hero.browse")}
                <ArrowRight
                  className="size-4 transition-transform duration-200 ease-out group-hover/button:translate-x-0.5"
                  aria-hidden="true"
                />
              </Button>
              <Button
                variant="outline"
                nativeButton={false}
                render={<Link href="/register" />}
                className="h-11 rounded-full border-white/35 bg-white/10 px-6 text-sm font-semibold text-white backdrop-blur-md transition-all duration-200 ease-out hover:border-white/60 hover:bg-white/20 hover:text-white motion-safe:hover:scale-[1.02] motion-safe:active:scale-[0.98] dark:border-white/35 dark:bg-white/10 dark:hover:border-white/60 dark:hover:bg-white/20 dark:hover:text-white"
              >
                {t("about.hero.sell")}
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  )
}

export { AboutHero }
