"use client"

import * as React from "react"
import { Eye, EyeOff, LockKeyhole } from "lucide-react"

import { useTranslation } from "@/components/language-provider"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

type PasswordInputProps = Omit<React.ComponentProps<typeof Input>, "type">

function PasswordInput({ className, id, ...props }: PasswordInputProps) {
  const { t } = useTranslation()
  const [visible, setVisible] = React.useState(false)
  const label = visible ? t("auth.hidePassword") : t("auth.showPassword")

  return (
    <div className="relative">
      <LockKeyhole
        className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
        aria-hidden="true"
      />
      <Input
        {...props}
        id={id}
        type={visible ? "text" : "password"}
        className={cn(
          "h-11 rounded-xl bg-background/60 pr-11 pl-10 text-base md:text-sm dark:bg-input/20",
          className
        )}
      />
      <button
        type="button"
        onClick={() => setVisible((current) => !current)}
        aria-label={label}
        aria-controls={id}
        aria-pressed={visible}
        title={label}
        className="absolute top-1/2 right-1.5 inline-flex size-8 -translate-y-1/2 items-center justify-center rounded-lg text-muted-foreground transition-colors outline-none hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/40"
      >
        {visible ? (
          <EyeOff className="size-4" aria-hidden="true" />
        ) : (
          <Eye className="size-4" aria-hidden="true" />
        )}
      </button>
    </div>
  )
}

export { PasswordInput }
export type { PasswordInputProps }
