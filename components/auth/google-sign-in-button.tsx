"use client"

import { Button } from "@/components/ui/button"
import { useTranslation } from "@/components/language-provider"
import { Spinner } from "@/components/ui/spinner"
import { cn } from "@/lib/utils"

type GoogleSignInButtonProps = {
  onClick?: () => void
  className?: string
  disabled?: boolean
  isLoading?: boolean
}

function GoogleSignInButton({
  onClick,
  className,
  disabled = false,
  isLoading = false,
}: GoogleSignInButtonProps) {
  const { t } = useTranslation()

  return (
    <Button
      type="button"
      variant="outline"
      onClick={onClick}
      disabled={disabled || isLoading}
      aria-busy={isLoading || undefined}
      className={cn(
        "h-11 w-full rounded-full border-border bg-background/80 text-sm font-medium text-foreground shadow-none transition-all duration-200 hover:bg-secondary hover:text-foreground motion-safe:hover:scale-[1.01] motion-safe:active:scale-[0.99] dark:bg-input/20 dark:hover:bg-input/40",
        className
      )}
    >
      {isLoading ? (
        <Spinner className="size-[1.125rem]" aria-hidden="true" />
      ) : (
        <svg
          viewBox="0 0 24 24"
          className="size-[1.125rem]"
          aria-hidden="true"
          focusable="false"
        >
          <path
            fill="currentColor"
            d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"
          />
        </svg>
      )}
      {t("auth.googleSignIn")}
    </Button>
  )
}

export { GoogleSignInButton }
export type { GoogleSignInButtonProps }
