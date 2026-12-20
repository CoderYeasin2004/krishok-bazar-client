"use client"

import Link from "next/link"

import { useTranslation } from "@/components/language-provider"
import { cn } from "@/lib/utils"

const logoStyles = {
  sm: {
    mark: 32,
    wordmark: "text-[0.9375rem]",
    tagline: "mt-1 text-[0.4375rem] tracking-[0.2em]",
  },
  md: {
    mark: 40,
    wordmark: "text-[1.0625rem]",
    tagline: "mt-1.5 text-[0.5rem] tracking-[0.2em]",
  },
  lg: {
    mark: 48,
    wordmark: "text-xl",
    tagline: "mt-1.5 text-[0.5625rem] tracking-[0.22em]",
  },
} as const

type BrandLogoSize = keyof typeof logoStyles

type BrandMarkProps = {
  size?: number
  className?: string
}

/**
 * Krishok Bazar brand mark — a sprouting leaf rising from a woven harvest
 * basket, set on a forest-green tile.
 */
function BrandMark({ size = 40, className }: BrandMarkProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 48 48"
      width={size}
      height={size}
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={cn("shrink-0", className)}
    >
      <rect className="fill-primary" width="48" height="48" rx="14" />

      {/* Sprout */}
      <path
        className="stroke-primary-foreground"
        d="M24 24.5V19.5"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        className="fill-primary-foreground/65"
        d="M23.7 20.4C23.5 15.8 20.2 12.4 15.4 11.9C15.1 16.6 18.4 20.1 23.7 20.4Z"
      />
      <path
        className="fill-primary-foreground"
        d="M24.3 20.1C24.5 14.8 28.2 10.7 33.9 10.2C34.1 15.7 30.1 19.9 24.3 20.1Z"
      />

      {/* Basket */}
      <rect
        className="fill-primary-foreground"
        x="9.5"
        y="23.5"
        width="29"
        height="4.5"
        rx="2.25"
      />
      <path
        className="fill-primary-foreground"
        d="M11.4 27.5H36.6L33.9 35.6C33.5 36.7 32.5 37.5 31.3 37.5H16.7C15.5 37.5 14.5 36.7 14.1 35.6L11.4 27.5Z"
      />
      <path
        className="stroke-primary/25"
        d="M18.2 29.6L19.2 35.6M24 29.6V36M29.8 29.6L28.8 35.6"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </svg>
  )
}

type BrandLogoProps = {
  href?: string
  size?: BrandLogoSize
  showTagline?: boolean
  className?: string
  onClick?: () => void
}

function BrandLogo({
  href = "/",
  size = "md",
  showTagline = true,
  className,
  onClick,
}: BrandLogoProps) {
  const { language, t } = useTranslation()
  const styles = logoStyles[size]

  return (
    <Link
      href={href}
      onClick={onClick}
      aria-label={t("brand.home")}
      className={cn(
        "inline-flex w-fit shrink-0 items-center rounded-xl outline-none focus-visible:ring-3 focus-visible:ring-ring/40 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        size === "sm" ? "gap-2" : "gap-2.5",
        className
      )}
    >
      <BrandMark size={styles.mark} />
      <span className="flex flex-col justify-center">
        <span
          className={cn(
            "leading-none font-semibold text-foreground",
            language === "bn" ? "tracking-normal" : "tracking-[-0.035em]",
            styles.wordmark
          )}
        >
          {t("brand.nameFirst")}{" "}
          <span className="text-primary">{t("brand.nameSecond")}</span>
        </span>
        {showTagline ? (
          <span
            className={cn(
              "leading-none font-medium text-muted-foreground uppercase",
              styles.tagline,
              language === "bn" && "tracking-[0.06em]"
            )}
          >
            {t("brand.tagline")}
          </span>
        ) : null}
      </span>
    </Link>
  )
}

export { BrandLogo, BrandMark }
export type { BrandLogoProps, BrandLogoSize, BrandMarkProps }
