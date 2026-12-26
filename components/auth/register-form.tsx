"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  ArrowRight,
  Mail,
  MapPin,
  Phone,
  Sprout,
  Tractor,
  User,
} from "lucide-react"
import { AnimatePresence, MotionConfig, motion } from "motion/react"

import { GoogleSignInButton } from "@/components/auth/google-sign-in-button"
import { PasswordInput } from "@/components/auth/password-input"
import { useTranslation } from "@/components/language-provider"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Spinner } from "@/components/ui/spinner"
import { toast } from "@/components/ui/toast"
import { authClient, getDashboardPath, normalizeRole } from "@/lib/auth-client"
import { getAuthToken } from "@/lib/auth-token"
import type { TranslationKey } from "@/lib/i18n"
import { cn } from "@/lib/utils"

const easeOut: [number, number, number, number] = [0.22, 1, 0.36, 1]
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

type AccountType = "user" | "operator"

type RegisterErrors = Partial<
  Record<
    | "fullName"
    | "email"
    | "password"
    | "confirmPassword"
    | "phone"
    | "district"
    | "farmGroupName"
    | "terms",
    TranslationKey
  >
>

const divisions = [
  {
    key: "dhaka",
    en: "Dhaka Division",
    bn: "ঢাকা বিভাগ",
    districts: [
      { en: "Dhaka", bn: "ঢাকা" },
      { en: "Gazipur", bn: "গাজীপুর" },
      { en: "Kishoreganj", bn: "কিশোরগঞ্জ" },
      { en: "Manikganj", bn: "মানিকগঞ্জ" },
      { en: "Munshiganj", bn: "মুন্সিগঞ্জ" },
      { en: "Narayanganj", bn: "নারায়ণগঞ্জ" },
      { en: "Narsingdi", bn: "নরসিংদী" },
      { en: "Tangail", bn: "টাঙ্গাইল" },
      { en: "Faridpur", bn: "ফরিদপুর" },
      { en: "Gopalganj", bn: "গোপালগঞ্জ" },
      { en: "Madaripur", bn: "মাদারীপুর" },
      { en: "Rajbari", bn: "রাজবাড়ী" },
      { en: "Shariatpur", bn: "শরীয়তপুর" },
    ],
  },
  {
    key: "mymensingh",
    en: "Mymensingh Division",
    bn: "ময়মনসিংহ বিভাগ",
    districts: [
      { en: "Mymensingh", bn: "ময়মনসিংহ" },
      { en: "Jamalpur", bn: "জামালপুর" },
      { en: "Netrokona", bn: "নেত্রকোণা" },
      { en: "Sherpur", bn: "শেরপুর" },
    ],
  },
  {
    key: "chattogram",
    en: "Chattogram Division",
    bn: "চট্টগ্রাম বিভাগ",
    districts: [
      { en: "Chattogram", bn: "চট্টগ্রাম" },
      { en: "Cox's Bazar", bn: "কক্সবাজার" },
      { en: "Bandarban", bn: "বান্দরবান" },
      { en: "Rangamati", bn: "রাঙ্গামাটি" },
      { en: "Khagrachhari", bn: "খাগড়াছড়ি" },
      { en: "Feni", bn: "ফেনী" },
      { en: "Noakhali", bn: "নোয়াখালী" },
      { en: "Lakshmipur", bn: "লক্ষ্মীপুর" },
      { en: "Cumilla", bn: "কুমিল্লা" },
      { en: "Brahmanbaria", bn: "ব্রাহ্মণবাড়িয়া" },
      { en: "Chandpur", bn: "চাঁদপুর" },
    ],
  },
  {
    key: "rajshahi",
    en: "Rajshahi Division",
    bn: "রাজশাহী বিভাগ",
    districts: [
      { en: "Rajshahi", bn: "রাজশাহী" },
      { en: "Bogura", bn: "বগুড়া" },
      { en: "Joypurhat", bn: "জয়পুরহাট" },
      { en: "Naogaon", bn: "নওগাঁ" },
      { en: "Natore", bn: "নাটোর" },
      { en: "Chapainawabganj", bn: "চাঁপাইনবাবগঞ্জ" },
      { en: "Pabna", bn: "পাবনা" },
      { en: "Sirajganj", bn: "সিরাজগঞ্জ" },
    ],
  },
  {
    key: "rangpur",
    en: "Rangpur Division",
    bn: "রংপুর বিভাগ",
    districts: [
      { en: "Rangpur", bn: "রংপুর" },
      { en: "Dinajpur", bn: "দিনাজপুর" },
      { en: "Gaibandha", bn: "গাইবান্ধা" },
      { en: "Kurigram", bn: "কুড়িগ্রাম" },
      { en: "Lalmonirhat", bn: "লালমনিরহাট" },
      { en: "Nilphamari", bn: "নীলফামারী" },
      { en: "Panchagarh", bn: "পঞ্চগড়" },
      { en: "Thakurgaon", bn: "ঠাকুরগাঁও" },
    ],
  },
  {
    key: "khulna",
    en: "Khulna Division",
    bn: "খুলনা বিভাগ",
    districts: [
      { en: "Khulna", bn: "খুলনা" },
      { en: "Bagerhat", bn: "বাগেরহাট" },
      { en: "Chuadanga", bn: "চুয়াডাঙ্গা" },
      { en: "Jashore", bn: "যশোর" },
      { en: "Jhenaidah", bn: "ঝিনাইদহ" },
      { en: "Kushtia", bn: "কুষ্টিয়া" },
      { en: "Magura", bn: "মাগুরা" },
      { en: "Meherpur", bn: "মেহেরপুর" },
      { en: "Narail", bn: "নড়াইল" },
      { en: "Satkhira", bn: "সাতক্ষীরা" },
    ],
  },
  {
    key: "barishal",
    en: "Barishal Division",
    bn: "বরিশাল বিভাগ",
    districts: [
      { en: "Barishal", bn: "বরিশাল" },
      { en: "Barguna", bn: "বরগুনা" },
      { en: "Bhola", bn: "ভোলা" },
      { en: "Jhalokati", bn: "ঝালকাঠি" },
      { en: "Patuakhali", bn: "পটুয়াখালী" },
      { en: "Pirojpur", bn: "পিরোজপুর" },
    ],
  },
  {
    key: "sylhet",
    en: "Sylhet Division",
    bn: "সিলেট বিভাগ",
    districts: [
      { en: "Sylhet", bn: "সিলেট" },
      { en: "Habiganj", bn: "হবিগঞ্জ" },
      { en: "Moulvibazar", bn: "মৌলভীবাজার" },
      { en: "Sunamganj", bn: "সুনামগঞ্জ" },
    ],
  },
] as const

const fieldOrder: Array<[keyof RegisterErrors, string]> = [
  ["fullName", "register-full-name"],
  ["email", "register-email"],
  ["password", "register-password"],
  ["confirmPassword", "register-confirm-password"],
  ["phone", "register-phone"],
  ["district", "register-district"],
  ["farmGroupName", "register-farm-group-name"],
  ["terms", "register-terms"],
]

function RegisterForm() {
  const router = useRouter()
  const { language, t } = useTranslation()
  const { data: session } = authClient.useSession()

  const [fullName, setFullName] = React.useState("")
  const [email, setEmail] = React.useState("")
  const [password, setPassword] = React.useState("")
  const [confirmPassword, setConfirmPassword] = React.useState("")
  const [phone, setPhone] = React.useState("")
  const [district, setDistrict] = React.useState("")
  const [accountType, setAccountType] = React.useState<AccountType>("user")
  const [farmGroupName, setFarmGroupName] = React.useState("")
  const [termsAccepted, setTermsAccepted] = React.useState(false)
  const [errors, setErrors] = React.useState<RegisterErrors>({})
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  const [isGoogleSubmitting, setIsGoogleSubmitting] = React.useState(false)
  const isBusy = isSubmitting || isGoogleSubmitting

  React.useEffect(() => {
    if (!session?.user) {
      return
    }

    void getAuthToken()
    router.replace(getDashboardPath(normalizeRole(session.user.role)))
  }, [router, session])

  const districtItems = React.useMemo(
    () =>
      divisions.flatMap((division) =>
        division.districts.map((item) => ({
          value: item.en,
          label: language === "bn" ? item.bn : item.en,
        }))
      ),
    [language]
  )

  function clearError(field: keyof RegisterErrors) {
    setErrors((current) =>
      current[field] ? { ...current, [field]: undefined } : current
    )
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (isBusy) {
      return
    }

    const nextErrors: RegisterErrors = {}

    if (!fullName.trim()) {
      nextErrors.fullName = "validation.required.fullName"
    }

    if (!email.trim()) {
      nextErrors.email = "validation.required.email"
    } else if (!EMAIL_PATTERN.test(email.trim())) {
      nextErrors.email = "validation.email"
    }

    if (!password) {
      nextErrors.password = "validation.required.password"
    } else if (password.length < 6) {
      nextErrors.password = "validation.passwordMin"
    } else if (!/[A-Z]/.test(password) || !/[a-z]/.test(password)) {
      nextErrors.password = "validation.passwordCase"
    }

    if (!confirmPassword) {
      nextErrors.confirmPassword = "validation.required.confirmPassword"
    } else if (confirmPassword !== password) {
      nextErrors.confirmPassword = "validation.passwordMatch"
    }

    if (!phone.trim()) {
      nextErrors.phone = "validation.required.phone"
    }

    if (!district) {
      nextErrors.district = "validation.required.district"
    }

    if (accountType === "operator" && !farmGroupName.trim()) {
      nextErrors.farmGroupName = "validation.required.farmGroupName"
    }

    if (!termsAccepted) {
      nextErrors.terms = "validation.required.terms"
    }

    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      const firstInvalid = fieldOrder.find(([field]) => nextErrors[field])
      if (firstInvalid) {
        document.getElementById(firstInvalid[1])?.focus()
      }
      return
    }

    const requestedRole: AccountType =
      accountType === "operator" ? "operator" : "user"

    setIsSubmitting(true)

    try {
      const { data, error } = await authClient.signUp.email({
        name: fullName.trim(),
        email: email.trim(),
        password,
        phone: phone.trim(),
        district,
        role: requestedRole,

        ...(requestedRole === "operator"
          ? { farmName: farmGroupName.trim() }
          : {}),

        callbackURL: getDashboardPath(requestedRole),
      })

      if (error || !data) {
        toast.add({
          type: "error",
          title: t("toast.error"),
          description: error?.message || t("auth.error.register"),
        })
        return
      }

      await getAuthToken({ forceRefresh: true })
      toast.add({
        type: "success",
        title: t("toast.registered"),
      })
      router.replace(
        getDashboardPath(
          normalizeRole(
            (data.user as { role?: unknown } | undefined)?.role ?? requestedRole
          )
        )
      )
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
          <div className="grid gap-4 sm:grid-cols-2">
            <Field data-invalid={Boolean(errors.fullName)}>
              <FieldLabel htmlFor="register-full-name">
                {t("auth.fullName")}
              </FieldLabel>
              <div className="relative">
                <User
                  className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
                  aria-hidden="true"
                />
                <Input
                  id="register-full-name"
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  required
                  placeholder={t("forms.placeholders.name")}
                  value={fullName}
                  onChange={(event) => {
                    setFullName(event.target.value)
                    clearError("fullName")
                  }}
                  aria-invalid={Boolean(errors.fullName)}
                  aria-describedby={
                    errors.fullName ? "register-full-name-error" : undefined
                  }
                  className="h-11 rounded-xl bg-background/60 pr-3.5 pl-10 text-base md:text-sm dark:bg-input/20"
                />
              </div>
              {errors.fullName ? (
                <FieldError id="register-full-name-error">
                  {t(errors.fullName)}
                </FieldError>
              ) : null}
            </Field>

            <Field data-invalid={Boolean(errors.email)}>
              <FieldLabel htmlFor="register-email">
                {t("auth.email")}
              </FieldLabel>
              <div className="relative">
                <Mail
                  className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
                  aria-hidden="true"
                />
                <Input
                  id="register-email"
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  required
                  placeholder={t("forms.placeholders.email")}
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value)
                    clearError("email")
                  }}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={
                    errors.email ? "register-email-error" : undefined
                  }
                  className="h-11 rounded-xl bg-background/60 pr-3.5 pl-10 text-base md:text-sm dark:bg-input/20"
                />
              </div>
              {errors.email ? (
                <FieldError id="register-email-error">
                  {t(errors.email)}
                </FieldError>
              ) : null}
            </Field>

            <Field data-invalid={Boolean(errors.password)}>
              <FieldLabel htmlFor="register-password">
                {t("auth.password")}
              </FieldLabel>
              <PasswordInput
                id="register-password"
                name="password"
                autoComplete="new-password"
                required
                placeholder={t("forms.placeholders.password")}
                value={password}
                onChange={(event) => {
                  setPassword(event.target.value)
                  clearError("password")
                  clearError("confirmPassword")
                }}
                aria-invalid={Boolean(errors.password)}
                aria-describedby={
                  errors.password
                    ? "register-password-hint register-password-error"
                    : "register-password-hint"
                }
              />
              <FieldDescription id="register-password-hint">
                {t("auth.passwordHint")}
              </FieldDescription>
              {errors.password ? (
                <FieldError id="register-password-error">
                  {t(errors.password)}
                </FieldError>
              ) : null}
            </Field>

            <Field data-invalid={Boolean(errors.confirmPassword)}>
              <FieldLabel htmlFor="register-confirm-password">
                {t("auth.confirmPassword")}
              </FieldLabel>
              <PasswordInput
                id="register-confirm-password"
                name="confirmPassword"
                autoComplete="new-password"
                required
                placeholder={t("forms.placeholders.password")}
                value={confirmPassword}
                onChange={(event) => {
                  setConfirmPassword(event.target.value)
                  clearError("confirmPassword")
                }}
                aria-invalid={Boolean(errors.confirmPassword)}
                aria-describedby={
                  errors.confirmPassword
                    ? "register-confirm-password-error"
                    : undefined
                }
              />
              {errors.confirmPassword ? (
                <FieldError id="register-confirm-password-error">
                  {t(errors.confirmPassword)}
                </FieldError>
              ) : null}
            </Field>

            <Field data-invalid={Boolean(errors.phone)}>
              <FieldLabel htmlFor="register-phone">
                {t("auth.phone")}
              </FieldLabel>
              <div className="relative">
                <Phone
                  className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
                  aria-hidden="true"
                />
                <Input
                  id="register-phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  required
                  placeholder={t("forms.placeholders.phone")}
                  value={phone}
                  onChange={(event) => {
                    setPhone(event.target.value)
                    clearError("phone")
                  }}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={
                    errors.phone ? "register-phone-error" : undefined
                  }
                  className="h-11 rounded-xl bg-background/60 pr-3.5 pl-10 text-base md:text-sm dark:bg-input/20"
                />
              </div>
              {errors.phone ? (
                <FieldError id="register-phone-error">
                  {t(errors.phone)}
                </FieldError>
              ) : null}
            </Field>

            <Field data-invalid={Boolean(errors.district)}>
              <FieldLabel htmlFor="register-district">
                {t("auth.district")}
              </FieldLabel>
              <Select
                items={districtItems}
                name="district"
                value={district || null}
                onValueChange={(value) => {
                  setDistrict(value ?? "")
                  clearError("district")
                }}
              >
                <SelectTrigger
                  id="register-district"
                  aria-invalid={Boolean(errors.district)}
                  aria-describedby={
                    errors.district ? "register-district-error" : undefined
                  }
                  className="h-11 w-full rounded-xl bg-background/60 px-3.5 text-base md:text-sm dark:bg-input/20"
                >
                  <MapPin
                    className="size-4 shrink-0 text-muted-foreground"
                    aria-hidden="true"
                  />
                  <SelectValue placeholder={t("auth.selectDistrict")} />
                </SelectTrigger>
                <SelectContent
                  alignItemWithTrigger={false}
                  sideOffset={6}
                  className="max-h-72"
                >
                  {divisions.map((division) => (
                    <SelectGroup key={division.key}>
                      <SelectLabel>
                        {language === "bn" ? division.bn : division.en}
                      </SelectLabel>
                      {division.districts.map((item) => (
                        <SelectItem key={item.en} value={item.en}>
                          {language === "bn" ? item.bn : item.en}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  ))}
                </SelectContent>
              </Select>
              {errors.district ? (
                <FieldError id="register-district-error">
                  {t(errors.district)}
                </FieldError>
              ) : null}
            </Field>
          </div>

          <FieldSet className="gap-2.5">
            <FieldLegend variant="label" className="mb-0">
              {t("auth.accountType")}
            </FieldLegend>
            <RadioGroup
              name="accountType"
              value={accountType}
              onValueChange={(value) => {
                if (value !== "user" && value !== "operator") {
                  return
                }
                setAccountType(value)
                if (value === "user") {
                  clearError("farmGroupName")
                }
              }}
              aria-label={t("auth.accountType")}
              className="grid gap-3 sm:grid-cols-2"
            >
              <label
                htmlFor="register-account-user"
                className={cn(
                  "flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition-colors outline-none has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-ring/40",
                  accountType === "user"
                    ? "border-primary/50 bg-accent/60"
                    : "border-border bg-background/40 hover:border-primary/30 hover:bg-accent/30"
                )}
              >
                <RadioGroupItem
                  id="register-account-user"
                  value="user"
                  className="mt-0.5"
                />
                <span className="flex min-w-0 flex-col gap-0.5">
                  <span className="flex items-center gap-1.5 text-sm font-medium text-foreground">
                    <User className="size-4 text-primary" aria-hidden="true" />
                    {t("auth.accountType.user")}
                  </span>
                  <span className="text-xs leading-relaxed text-muted-foreground">
                    {t("auth.accountType.userDescription")}
                  </span>
                </span>
              </label>

              <label
                htmlFor="register-account-operator"
                className={cn(
                  "flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition-colors outline-none has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-ring/40",
                  accountType === "operator"
                    ? "border-primary/50 bg-accent/60"
                    : "border-border bg-background/40 hover:border-primary/30 hover:bg-accent/30"
                )}
              >
                <RadioGroupItem
                  id="register-account-operator"
                  value="operator"
                  className="mt-0.5"
                />
                <span className="flex min-w-0 flex-col gap-0.5">
                  <span className="flex items-center gap-1.5 text-sm font-medium text-foreground">
                    <Tractor
                      className="size-4 text-primary"
                      aria-hidden="true"
                    />
                    {t("auth.accountType.operator")}
                  </span>
                  <span className="text-xs leading-relaxed text-muted-foreground">
                    {t("auth.accountType.operatorDescription")}
                  </span>
                </span>
              </label>
            </RadioGroup>
          </FieldSet>

          <AnimatePresence initial={false}>
            {accountType === "operator" ? (
              <motion.div
                key="farm-group-name"
                initial={{ opacity: 0, height: 0, y: -6 }}
                animate={{ opacity: 1, height: "auto", y: 0 }}
                exit={{ opacity: 0, height: 0, y: -6 }}
                transition={{ duration: 0.25, ease: easeOut }}
                className="overflow-hidden"
              >
                <Field
                  data-invalid={Boolean(errors.farmGroupName)}
                  className="pt-0.5"
                >
                  <FieldLabel htmlFor="register-farm-group-name">
                    {t("auth.farmGroupName")}
                  </FieldLabel>
                  <div className="relative">
                    <Sprout
                      className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
                      aria-hidden="true"
                    />
                    <Input
                      id="register-farm-group-name"
                      name="farmGroupName"
                      type="text"
                      autoComplete="organization"
                      required={accountType === "operator"}
                      placeholder={t("auth.farmGroupNamePlaceholder")}
                      value={farmGroupName}
                      onChange={(event) => {
                        setFarmGroupName(event.target.value)
                        clearError("farmGroupName")
                      }}
                      aria-invalid={Boolean(errors.farmGroupName)}
                      aria-describedby={
                        errors.farmGroupName
                          ? "register-farm-group-name-help register-farm-group-name-error"
                          : "register-farm-group-name-help"
                      }
                      className="h-11 rounded-xl bg-background/60 pr-3.5 pl-10 text-base md:text-sm dark:bg-input/20"
                    />
                  </div>
                  <FieldDescription id="register-farm-group-name-help">
                    {t("auth.farmGroupNameHelp")}
                  </FieldDescription>
                  {errors.farmGroupName ? (
                    <FieldError id="register-farm-group-name-error">
                      {t(errors.farmGroupName)}
                    </FieldError>
                  ) : null}
                </Field>
              </motion.div>
            ) : null}
          </AnimatePresence>

          <Field data-invalid={Boolean(errors.terms)}>
            <div
              className={cn(
                "flex items-start gap-3 rounded-xl border bg-background/40 p-3.5 transition-colors",
                errors.terms ? "border-destructive/60" : "border-border/80"
              )}
            >
              <Checkbox
                id="register-terms"
                name="terms"
                checked={termsAccepted}
                onCheckedChange={(checked) => {
                  setTermsAccepted(checked)
                  clearError("terms")
                }}
                aria-invalid={Boolean(errors.terms)}
                aria-describedby={
                  errors.terms ? "register-terms-error" : undefined
                }
                className="mt-0.5"
              />
              <label
                htmlFor="register-terms"
                className="cursor-pointer text-sm leading-snug text-muted-foreground select-none"
              >
                {t("auth.termsLabel")}
              </label>
            </div>
            {errors.terms ? (
              <FieldError id="register-terms-error">
                {t(errors.terms)}
              </FieldError>
            ) : null}
          </Field>

          <Button
            type="submit"
            disabled={isBusy}
            aria-busy={isSubmitting || undefined}
            className="h-11 w-full rounded-full text-sm font-semibold shadow-sm shadow-primary/20 transition-all duration-200 motion-safe:hover:scale-[1.01] motion-safe:active:scale-[0.99]"
          >
            {isSubmitting ? (
              <Spinner className="size-4" aria-hidden="true" />
            ) : null}
            {t("auth.registerAction")}
            {isSubmitting ? null : (
              <ArrowRight className="size-4" aria-hidden="true" />
            )}
          </Button>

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
            {t("auth.haveAccount")}{" "}
            <Link
              href="/login"
              className="rounded-sm font-semibold text-primary underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/40"
            >
              {t("auth.loginLink")}
            </Link>
          </p>
        </form>
      </motion.div>
    </MotionConfig>
  )
}

export { RegisterForm }
