"use client"

import { Sprout } from "lucide-react"
import { MotionConfig, motion } from "motion/react"

import { BrandLogo } from "@/components/brand/logo"
import { useTranslation } from "@/components/language-provider"
import type { TranslationKey } from "@/lib/i18n"

const easeOut: [number, number, number, number] = [0.22, 1, 0.36, 1]

type AuthHeaderProps = {
  headingId: string
  eyebrowKey: TranslationKey
  titleKey: TranslationKey
  subtitleKey: TranslationKey
}

function AuthHeader({
  headingId,
  eyebrowKey,
  titleKey,
  subtitleKey,
}: AuthHeaderProps) {
  const { t } = useTranslation()

  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: easeOut }}
        className="flex flex-col items-center text-center"
      >
        <BrandLogo size="lg" className="mb-5 sm:mb-6" />

        <p className="inline-flex items-center gap-1.5 rounded-full border border-primary/15 bg-accent px-3 py-1 text-xs font-medium tracking-wide text-accent-foreground">
          <Sprout className="size-3.5" aria-hidden="true" />
          {t(eyebrowKey)}
        </p>

        <h1
          id={headingId}
          className="mt-4 text-2xl font-semibold tracking-[-0.03em] text-foreground sm:text-[1.75rem]"
        >
          {t(titleKey)}
        </h1>

        <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground sm:text-[0.9375rem]">
          {t(subtitleKey)}
        </p>
      </motion.div>
    </MotionConfig>
  )
}

export { AuthHeader }
export type { AuthHeaderProps }
