"use client"

import Link from "next/link"
import { ArrowRight, Sprout } from "lucide-react"
import {
  MotionConfig,
  motion,
  useReducedMotion,
  type Variants,
} from "motion/react"

import { Button } from "@/components/ui/button"
import { useTranslation } from "@/components/language-provider"

import { CtaLandscape, ProduceBasket } from "./illustrations/cta-landscape"

const easeOut: [number, number, number, number] = [0.22, 1, 0.36, 1]

const contentVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: easeOut },
  },
}

function FinalCta() {
  const shouldReduceMotion = useReducedMotion()
  const { t } = useTranslation()

  return (
    <MotionConfig reducedMotion="user">
      <section
        aria-labelledby="final-cta-heading"
        className="relative isolate overflow-hidden bg-[#0c2417]"
      >
        <div aria-hidden="true" className="absolute inset-0 -z-20">
          <motion.div
            className="absolute inset-[-3%]"
            animate={
              shouldReduceMotion
                ? undefined
                : { scale: [1, 1.05, 1], x: ["0%", "1%", "0%"] }
            }
            transition={{ duration: 32, repeat: Infinity, ease: "easeInOut" }}
          >
            <CtaLandscape className="size-full" />
          </motion.div>
        </div>

        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[#07180f]/70" />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-linear-to-r from-[#05130c]/85 via-[#071a10]/55 to-[#071a10]/40"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 -z-10 h-16 bg-linear-to-b from-background/25 to-transparent"
        />

        {/* floating accents */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <motion.span
            className="absolute top-[22%] left-[8%] text-[#b7f0a4]/50"
            animate={
              shouldReduceMotion
                ? undefined
                : { y: [0, -12, 0], rotate: [0, 16, 0], opacity: [0.35, 0.7, 0.35] }
            }
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          >
            <Sprout className="size-6" />
          </motion.span>
          <motion.span
            className="absolute top-[28%] right-[36%] hidden text-[#b7f0a4]/40 sm:block"
            animate={
              shouldReduceMotion
                ? undefined
                : { y: [0, 10, 0], rotate: [0, -14, 0], opacity: [0.3, 0.65, 0.3] }
            }
            transition={{ duration: 8, delay: 0.7, repeat: Infinity, ease: "easeInOut" }}
          >
            <Sprout className="size-5" />
          </motion.span>
        </div>

        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-8 px-4 py-14 sm:px-6 sm:py-16 lg:grid-cols-[1fr_19rem] lg:gap-6 lg:px-8 lg:py-20">
          <motion.div
            variants={contentVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.35 }}
            className="mx-auto max-w-2xl text-center"
          >
            <motion.h2
              variants={itemVariants}
              id="final-cta-heading"
              className="text-balance text-3xl leading-[1.08] font-bold tracking-[-0.04em] text-white sm:text-4xl lg:text-5xl"
            >
              {t("about.cta.titleLead")}{" "}
              <span className="text-[#b7f0a4]">
                {t("about.cta.titleAccent")}
              </span>
            </motion.h2>

            <motion.p
              variants={itemVariants}
              className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-[#e2eddb]/90 sm:text-base"
            >
              {t("about.cta.description")}
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="mt-7 flex justify-center"
            >
              <Button
                nativeButton={false}
                render={<Link href="/harvest-batches" />}
                className="h-11 rounded-full bg-[#2f9e4f] px-7 text-sm font-semibold text-white shadow-lg shadow-black/25 transition-all duration-200 ease-out hover:bg-[#38b45c] motion-safe:hover:scale-[1.02] motion-safe:active:scale-[0.98]"
              >
                {t("about.cta.button")}
                <ArrowRight
                  className="size-4 transition-transform duration-200 ease-out group-hover/button:translate-x-0.5"
                  aria-hidden="true"
                />
              </Button>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 26, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, ease: easeOut, delay: 0.1 }}
            className="relative mx-auto w-56 sm:w-64 lg:w-full lg:max-w-none"
          >
            <motion.div
              animate={shouldReduceMotion ? undefined : { y: [0, -8, 0] }}
              transition={{ duration: 5.6, repeat: Infinity, ease: "easeInOut" }}
            >
              <ProduceBasket className="drop-shadow-2xl" />
            </motion.div>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  )
}

export { FinalCta }
