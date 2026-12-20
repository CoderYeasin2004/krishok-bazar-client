import { cn } from "@/lib/utils"

type OrnamentProps = { className?: string; mirrored?: boolean }

function SectionFlourish({ className, mirrored = false }: OrnamentProps) {
  return (
    <svg
      viewBox="0 0 64 24"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={cn("h-5 w-14 shrink-0 text-primary", mirrored && "-scale-x-100", className)}
    >
      <path
        d="M2 18C14 18 26 14 38 6"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.55"
      />
      <path d="M38 6C30 4 26 8 24 12C30 13 35 11 38 6Z" fill="currentColor" />
      <path d="M26 14C20 12 16 14 14 18C19 19 24 18 26 14Z" fill="currentColor" opacity="0.7" />
      <path d="M12 18C8 17 5 18 3 20C7 21 10 20 12 18Z" fill="currentColor" opacity="0.45" />
    </svg>
  )
}

function LeafGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={cn("size-6", className)}
    >
      <path
        d="M40 8C22 8 10 17 10 30C10 33 11 36 13 38C25 38 40 27 40 8Z"
        fill="currentColor"
      />
      <path
        d="M11 39C17 30 24 23 34 15"
        stroke="var(--background)"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.55"
      />
    </svg>
  )
}

export { SectionFlourish, LeafGlyph }
export type { OrnamentProps }
