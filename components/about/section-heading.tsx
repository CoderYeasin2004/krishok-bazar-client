import * as React from "react"

import { cn } from "@/lib/utils"

import { SectionFlourish } from "./illustrations/ornaments"

type SectionHeadingProps = {
  id?: string
  title: React.ReactNode
  description?: React.ReactNode
  className?: string
  titleClassName?: string
}

function SectionHeading({
  id,
  title,
  description,
  className,
  titleClassName,
}: SectionHeadingProps) {
  return (
    <div className={cn("mx-auto max-w-2xl text-center", className)}>
      <div className="flex items-center justify-center gap-3 sm:gap-4">
        <SectionFlourish className="hidden sm:block" />
        <h2
          id={id}
          className={cn(
            "text-balance text-3xl font-bold tracking-[-0.035em] text-foreground sm:text-4xl lg:text-[2.6rem] lg:leading-[1.12]",
            titleClassName
          )}
        >
          {title}
        </h2>
        <SectionFlourish mirrored className="hidden sm:block" />
      </div>
      {description ? (
        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          {description}
        </p>
      ) : null}
    </div>
  )
}

export { SectionHeading }
