"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowRight, Info, Mail } from "lucide-react"
import { AnimatePresence, MotionConfig, motion } from "motion/react"

import { GoogleSignInButton } from "@/components/auth/google-sign-in-button"
import { PasswordInput } from "@/components/auth/password-input"
import { useTranslation } from "@/components/language-provider"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { Spinner } from "@/components/ui/spinner"
import { toast } from "@/components/ui/toast"
import { authClient, getDashboardPath, normalizeRole } from "@/lib/auth-client"
import { getAuthToken } from "@/lib/auth-token"
import type { TranslationKey } from "@/lib/i18n"

const easeOut: [number, number, number, number] = [0.22, 1, 0.36, 1]
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

type LoginErrors = {
  email?: TranslationKey
  password?: TranslationKey
}

type Notice = "forgot"

const noticeKeys: Record<Notice, TranslationKey> = {
  forgot: "auth.notice.forgot",
}

function LoginForm() {
  const router = useRouter()
  const { t } = useTranslation()
  const { data: session, isPending } = authClient.useSession()
  const [email, setEmail] = React.useState("")
  const [password, setPassword] = React.useState("")
  const [rememberMe, setRememberMe] = React.useState(false)
  const [errors, setErrors] = React.useState<LoginErrors>({})
  const [notice, setNotice] = React.useState<Notice | null>(null)
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  const [isGoogleSubmitting, setIsGoogleSubmitting] = React.useState(false)
  const isBusy = isSubmitting || isGoogleSubmitting

  React.useEffect(() => {
    const authStatus =
      typeof window !== "undefined"
        ? new URLSearchParams(window.location.search).get("auth")
        : null

    if (!session?.user) {
      if (!isPending && authStatus === "error") {
        toast.add({
          type: "error",
          title: t("toast.error"),
          description: t("auth.error.google"),
        })
        router.replace("/login")
      }
      return
    }

    const handleAuthenticated = async () => {
      const token = await getAuthToken({
        forceRefresh: authStatus === "google",
      })

      if (!token) {
        toast.add({
          type: "error",
          title: t("toast.error"),
          description: t("auth.error.login"),
        })
        return
      }

      if (authStatus === "google") {
        toast.add({
          type: "success",
          title: t("toast.loggedIn"),
        })
      }

      router.replace(getDashboardPath(normalizeRole(session.user.role)))
    }

    void handleAuthenticated()
  }, [isPending, router, session, t])

  function clearError(field: keyof LoginErrors) {
    setErrors((current) =>
      current[field] ? { ...current, [field]: undefined } : current
    )
  }

  function handleEmailChange(event: React.ChangeEvent<HTMLInputElement>) {
    setEmail(event.target.value)
    clearError("email")
    setNotice(null)
  }

  function handlePasswordChange(event: React.ChangeEvent<HTMLInputElement>) {
    setPassword(event.target.value)
    clearError("password")
    setNotice(null)
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (isBusy) {
      return
    }

    const nextErrors: LoginErrors = {}

    if (!email.trim()) {
      nextErrors.email = "validation.required.email"
    } else if (!EMAIL_PATTERN.test(email.trim())) {
      nextErrors.email = "validation.email"
    }

    if (!password) {
      nextErrors.password = "validation.required.password"
    }

    setErrors(nextErrors)

    if (nextErrors.email || nextErrors.password) {
      setNotice(null)
      const firstInvalidId = nextErrors.email ? "login-email" : "login-password"
      document.getElementById(firstInvalidId)?.focus()
      return
    }

    setIsSubmitting(true)

    try {
      const { data, error } = await authClient.signIn.email({
        email: email.trim(),
        password,
        rememberMe,
      })

      if (error || !data) {
        toast.add({
          type: "error",
          title: t("toast.error"),
          description: error?.message || t("auth.error.login"),
        })
        return
      }

      const token = await getAuthToken({ forceRefresh: true })

      if (!token) {
        toast.add({
          type: "error",
          title: t("toast.error"),
          description: t("auth.error.login"),
        })
        return
      }

      toast.add({
        type: "success",
        title: t("toast.loggedIn"),
      })
      router.replace(getDashboardPath(normalizeRole(data.user?.role)))
      router.refresh()
    } catch {
      toast.add({
        type: "error",
        title: t("toast.error"),
        description: t("toast.networkError"),
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  async function handleGoogleSignIn() {
    if (isBusy) {
      return
    }

    setIsGoogleSubmitting(true)

    try {
      const origin = window.location.origin
      const callbackURL = new URL("/login", origin)
      callbackURL.searchParams.set("auth", "google")
      const errorCallbackURL = new URL("/login", origin)
      errorCallbackURL.searchParams.set("auth", "error")
      const { data, error } = await authClient.signIn.social({
        provider: "google",
        callbackURL: callbackURL.toString(),
        newUserCallbackURL: callbackURL.toString(),
        errorCallbackURL: errorCallbackURL.toString(),
      })

      if (error) {
        toast.add({
          type: "error",
          title: t("toast.error"),
          description: error.message || t("auth.error.google"),
        })
        setIsGoogleSubmitting(false)
        return
      }

      if (!data?.url) {
        setIsGoogleSubmitting(false)
      }
    } catch {
      toast.add({
        type: "error",
        title: t("toast.error"),
        description: t("toast.networkError"),
      })
      setIsGoogleSubmitting(false)
    }
  }

  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.08, ease: easeOut }}
      >
        <form
          noValidate
          onSubmit={handleSubmit}
          aria-busy={isBusy || undefined}
          className="flex flex-col gap-5"
        >
          <Field data-invalid={Boolean(errors.email)}>
            <FieldLabel htmlFor="login-email">{t("auth.email")}</FieldLabel>
            <div className="relative">
              <Mail
                className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <Input
                id="login-email"
                name="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                required
                placeholder={t("forms.placeholders.email")}
                value={email}
                onChange={handleEmailChange}
                disabled={isBusy}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={
                  errors.email ? "login-email-error" : undefined
                }
                className="h-11 rounded-xl bg-background/60 pr-3.5 pl-10 text-base md:text-sm dark:bg-input/20"
              />
            </div>
            {errors.email ? (
              <FieldError id="login-email-error">{t(errors.email)}</FieldError>
            ) : null}
          </Field>

          <Field data-invalid={Boolean(errors.password)}>
            <div className="flex items-center justify-between gap-3">
              <FieldLabel htmlFor="login-password">
                {t("auth.password")}
              </FieldLabel>
              <Link
                href="/forgot-password"
                onClick={(event) => {
                  event.preventDefault()
                  setNotice("forgot")
                }}
                className="rounded-sm text-xs font-medium text-primary underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/40"
              >
                {t("auth.forgotPassword")}
              </Link>
            </div>
            <PasswordInput
              id="login-password"
              name="password"
              autoComplete="current-password"
              required
              placeholder={t("forms.placeholders.password")}
              value={password}
              onChange={handlePasswordChange}
              disabled={isBusy}
              aria-invalid={Boolean(errors.password)}
              aria-describedby={
                errors.password ? "login-password-error" : undefined
              }
            />
            {errors.password ? (
              <FieldError id="login-password-error">
                {t(errors.password)}
              </FieldError>
            ) : null}
          </Field>

          <label className="inline-flex w-fit cursor-pointer items-center gap-2.5 text-sm text-muted-foreground select-none">
            <Checkbox
              id="login-remember"
              name="remember"
              checked={rememberMe}
              onCheckedChange={setRememberMe}
              disabled={isBusy}
            />
            <span>{t("auth.rememberMe")}</span>
          </label>

          <Button
            type="submit"
            disabled={isBusy}
            aria-busy={isSubmitting || undefined}
            className="h-11 w-full rounded-full text-sm font-semibold shadow-sm shadow-primary/20 transition-all duration-200 motion-safe:hover:scale-[1.01] motion-safe:active:scale-[0.99]"
          >
            {isSubmitting ? (
              <Spinner className="size-4" aria-hidden="true" />
            ) : null}
            {t("auth.loginAction")}
            {isSubmitting ? null : (
              <ArrowRight className="size-4" aria-hidden="true" />
            )}
          </Button>

          <AnimatePresence initial={false} mode="wait">
            {notice ? (
              <motion.div
                key={notice}
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2, ease: easeOut }}
              >
                <Alert
                  role="status"
                  aria-live="polite"
                  className="border-primary/20 bg-accent/60 text-accent-foreground"
                >
                  <Info className="size-4" aria-hidden="true" />
                  <AlertDescription className="text-accent-foreground/85">
                    {t(noticeKeys[notice])}
                  </AlertDescription>
                </Alert>
              </motion.div>
            ) : null}
          </AnimatePresence>

          <div className="flex items-center gap-3">
            <Separator className="flex-1" />
            <span className="shrink-0 text-xs font-medium tracking-wide text-muted-foreground uppercase">
              {t("auth.orContinueWith")}
            </span>
            <Separator className="flex-1" />
          </div>

          <GoogleSignInButton
            onClick={handleGoogleSignIn}
            disabled={isBusy}
            isLoading={isGoogleSubmitting}
          />

          <p className="text-center text-sm text-muted-foreground">
            {t("auth.noAccount")}{" "}
            <Link
              href="/register"
              className="rounded-sm font-semibold text-primary underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/40"
            >
              {t("auth.registerLink")}
            </Link>
          </p>
        </form>
      </motion.div>
    </MotionConfig>
  )
}

export { LoginForm }
