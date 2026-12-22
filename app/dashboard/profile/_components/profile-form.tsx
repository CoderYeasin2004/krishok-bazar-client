"use client"

import * as React from "react"
import {
  AtSign,
  ImagePlus,
  Info,
  Lock,
  MapPin,
  Phone,
  RotateCcw,
  Save,
  Sprout,
  UserRound,
} from "lucide-react"
import { motion } from "motion/react"

import { useTranslation } from "@/components/language-provider"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { toast } from "@/components/ui/toast"
import type { AuthRole } from "@/lib/auth-client"
import type { TranslationKey } from "@/lib/i18n"
import type {
  ProfileField,
  ProfileFormErrors,
  ProfileFormProps,
  ProfileFormValues,
  ProfileSessionUser,
} from "@/lib/types/profile"

import { profileDistricts } from "./profile-options"

const easeOut: [number, number, number, number] = [0.22, 1, 0.36, 1]

const roleLabelKeys: Record<AuthRole, TranslationKey> = {
  user: "auth.role.user",
  operator: "auth.role.operator",
  admin: "auth.role.admin",
}

const inputClass =
  "h-11 rounded-xl border-border/70 bg-background/70 pr-3.5 pl-10 text-base shadow-xs md:text-sm dark:bg-input/20"

const plainInputClass =
  "h-11 rounded-xl border-border/70 bg-background/70 px-3.5 text-base shadow-xs md:text-sm dark:bg-input/20"

const readOnlyInputClass =
  "h-11 cursor-default rounded-xl border-border/70 bg-muted/40 pr-3.5 pl-10 text-muted-foreground shadow-none focus-visible:border-border focus-visible:ring-0 dark:bg-muted/30"

type ProfileFormFieldId = ProfileField | "email" | "role"

const fieldOrder: ProfileField[] = [
  "name",
  "phone",
  "district",
  "farmName",
  "photoUrl",
]

function getString(value: unknown) {
  return typeof value === "string" ? value : ""
}

function getFarmName(user: ProfileSessionUser) {
  const farmName = getString(user.farmName).trim()

  if (farmName) {
    return farmName
  }

  return getString(user.farmGroupName).trim()
}

function getInitialValues(user: ProfileSessionUser): ProfileFormValues {
  return {
    name: getString(user.name).trim(),
    photoUrl: getString(user.image).trim(),
    phone: getString(user.phone).trim(),
    district: getString(user.district).trim(),
    farmName: getFarmName(user),
  }
}

function isValidPhotoUrl(value: string) {
  if (!value) {
    return true
  }

  try {
    const url = new URL(value)

    return url.protocol === "http:" || url.protocol === "https:"
  } catch {
    return false
  }
}

function isValidBangladeshiPhone(value: string) {
  const normalized = value.replace(/[\s-]/g, "")

  return /^(?:\+?880|0)1[3-9]\d{8}$/.test(normalized)
}

function ProfileForm({ user, role }: ProfileFormProps) {
  const { t } = useTranslation()
  const idPrefix = React.useId()

  const initialValues = React.useMemo(() => getInitialValues(user), [user])
  const [values, setValues] =
    React.useState<ProfileFormValues>(initialValues)
  const [errors, setErrors] = React.useState<ProfileFormErrors>({})

  const getFieldId = React.useCallback(
    (field: ProfileFormFieldId) => `${idPrefix}-${field}`,
    [idPrefix]
  )

  const getErrorId = React.useCallback(
    (field: ProfileField) => `${getFieldId(field)}-error`,
    [getFieldId]
  )

  const districtItems = React.useMemo(() => {
    const items = profileDistricts.map((district) => ({
      value: district,
      label: district,
    }))

    if (
      initialValues.district &&
      !profileDistricts.includes(initialValues.district)
    ) {
      return [
        { value: initialValues.district, label: initialValues.district },
        ...items,
      ]
    }

    return items
  }, [initialValues.district])

  const displayName = values.name.trim() || t("nav.account")
  const email = getString(user.email).trim() || "—"
  const roleLabel = t(roleLabelKeys[role])
  const trimmedPhotoUrl = values.photoUrl.trim()
  const previewPhotoUrl = isValidPhotoUrl(trimmedPhotoUrl)
    ? trimmedPhotoUrl || null
    : null
  const isOperator = role === "operator"

  function updateField(field: ProfileField, value: string) {
    setValues((current) => ({ ...current, [field]: value }))
    setErrors((current) =>
      current[field] ? { ...current, [field]: undefined } : current
    )
  }

  function validate() {
    const nextErrors: ProfileFormErrors = {}

    if (!values.name.trim()) {
      nextErrors.name = t("validation.required.fullName")
    }

    const photoUrl = values.photoUrl.trim()

    if (photoUrl && !isValidPhotoUrl(photoUrl)) {
      nextErrors.photoUrl =
        "Enter a valid image URL starting with http:// or https://."
    }

    if (!values.phone.trim()) {
      nextErrors.phone = t("validation.required.phone")
    } else if (!isValidBangladeshiPhone(values.phone.trim())) {
      nextErrors.phone = t("validation.phone")
    }

    if (!values.district.trim()) {
      nextErrors.district = t("validation.required.district")
    }

    if (isOperator && !values.farmName.trim()) {
      nextErrors.farmName = t("validation.required.farmGroupName")
    }

    return nextErrors
  }

  function handleReset() {
    setValues(initialValues)
    setErrors({})
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const nextErrors = validate()
    setErrors(nextErrors)

    const firstInvalid = fieldOrder.find((field) => nextErrors[field])

    if (firstInvalid) {
      document.getElementById(getFieldId(firstInvalid))?.focus()
      return
    }

    toast.add({
      type: "info",
      title: "Profile changes are not saved",
      description:
        "This form is a UI preview and is not connected to account updates yet.",
    })
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: easeOut, delay: 0.08 }}
      className="flex flex-col gap-4"
    >
      <div className="flex gap-3 rounded-2xl border border-primary/20 bg-primary/5 p-4">
        <Info
          className="mt-0.5 size-5 shrink-0 text-primary"
          aria-hidden="true"
        />
        <div>
          <p className="text-sm font-medium text-foreground">
            Profile changes are not saved yet
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            This form is a UI preview. Editing is available here, but updates
            are not connected to your account.
          </p>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] lg:items-start lg:gap-6">
        <Card className="gap-0 rounded-2xl border-0 pt-0 shadow-sm ring-1 shadow-primary/5 ring-border/70 [--card-spacing:0] lg:sticky lg:top-[6.5rem]">
          <div className="relative overflow-hidden border-b border-border/70 p-5 sm:p-6">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-[radial-gradient(80%_100%_at_50%_0%,var(--accent),transparent_80%)]"
            />
            <div className="relative flex flex-col items-center text-center">
              <Avatar className="size-20 rounded-2xl shadow-sm ring-4 ring-background after:rounded-2xl">
                {previewPhotoUrl ? (
                  <AvatarImage
                    src={previewPhotoUrl}
                    alt={displayName}
                    referrerPolicy="no-referrer"
                    className="rounded-2xl object-cover"
                  />
                ) : null}
                <AvatarFallback className="rounded-2xl bg-primary/10 text-primary">
                  <UserRound className="size-8" aria-hidden="true" />
                </AvatarFallback>
              </Avatar>

              <h2
                className="mt-4 max-w-full truncate text-lg font-semibold tracking-tight text-foreground"
                title={displayName}
              >
                {displayName}
              </h2>
              <p
                className="mt-1 max-w-full truncate text-sm text-muted-foreground"
                title={email}
              >
                {email}
              </p>
              <Badge
                variant="outline"
                className="mt-3 border-primary/20 bg-primary/10 font-medium text-primary"
              >
                {roleLabel}
              </Badge>
            </div>
          </div>

          <dl className="grid gap-4 p-5 text-sm sm:p-6">
            <div className="flex min-w-0 items-center gap-3">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-muted/70 text-muted-foreground">
                <Phone className="size-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <dt className="text-xs text-muted-foreground">Phone</dt>
                <dd className="mt-0.5 truncate font-medium text-foreground">
                  {values.phone.trim() || "—"}
                </dd>
              </div>
            </div>

            <div className="flex min-w-0 items-center gap-3">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-muted/70 text-muted-foreground">
                <MapPin className="size-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <dt className="text-xs text-muted-foreground">District</dt>
                <dd className="mt-0.5 truncate font-medium text-foreground">
                  {values.district || "—"}
                </dd>
              </div>
            </div>

            {isOperator ? (
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-muted/70 text-muted-foreground">
                  <Sprout className="size-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <dt className="text-xs text-muted-foreground">Farm Name</dt>
                  <dd className="mt-0.5 truncate font-medium text-foreground">
                    {values.farmName.trim() || "—"}
                  </dd>
                </div>
              </div>
            ) : null}
          </dl>

          <div className="border-t border-border/70 bg-muted/20 px-5 py-4 sm:px-6">
            <p className="text-xs leading-relaxed text-muted-foreground">
              The avatar preview updates from the Photo URL field. An empty or
              invalid URL shows the default avatar.
            </p>
          </div>
        </Card>

        <Card className="min-w-0 gap-0 rounded-2xl border-0 pt-0 shadow-sm ring-1 shadow-primary/5 ring-border/70 [--card-spacing:0]">
          <form onSubmit={handleSubmit} noValidate>
            <div className="border-b border-border/70 p-5 sm:p-6">
              <div className="flex items-start gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <UserRound className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="font-semibold text-foreground">
                    {t("profile.personalInfo")}
                  </h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Update your personal details for your Krishok Bazar
                    account.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid gap-5 p-5 sm:grid-cols-2 sm:p-6">
              <Field data-invalid={Boolean(errors.name)}>
                <FieldLabel htmlFor={getFieldId("name")}>
                  {t("auth.fullName")}
                </FieldLabel>
                <Input
                  id={getFieldId("name")}
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  placeholder={t("forms.placeholders.name")}
                  value={values.name}
                  onChange={(event) => updateField("name", event.target.value)}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={
                    errors.name ? getErrorId("name") : undefined
                  }
                  className={plainInputClass}
                />
                {errors.name ? (
                  <FieldError id={getErrorId("name")}>
                    {errors.name}
                  </FieldError>
                ) : null}
              </Field>

              <Field data-invalid={Boolean(errors.phone)}>
                <FieldLabel htmlFor={getFieldId("phone")}>
                  {t("auth.phone")}
                </FieldLabel>
                <div className="relative">
                  <Phone
                    className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
                    aria-hidden="true"
                  />
                  <Input
                    id={getFieldId("phone")}
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    required
                    placeholder={t("forms.placeholders.phone")}
                    value={values.phone}
                    onChange={(event) =>
                      updateField("phone", event.target.value)
                    }
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={
                      errors.phone
                        ? getErrorId("phone")
                        : `${getFieldId("phone")}-hint`
                    }
                    className={inputClass}
                  />
                </div>
                {errors.phone ? (
                  <FieldError id={getErrorId("phone")}>
                    {errors.phone}
                  </FieldError>
                ) : (
                  <FieldDescription id={`${getFieldId("phone")}-hint`}>
                    Use a Bangladeshi mobile number, e.g. 01712345678.
                  </FieldDescription>
                )}
              </Field>

              <Field data-invalid={Boolean(errors.district)}>
                <FieldLabel htmlFor={getFieldId("district")}>
                  {t("auth.district")}
                </FieldLabel>
                <Select
                  items={districtItems}
                  name="district"
                  value={values.district || null}
                  onValueChange={(value) =>
                    updateField("district", value ?? "")
                  }
                >
                  <SelectTrigger
                    id={getFieldId("district")}
                    aria-invalid={Boolean(errors.district)}
                    aria-describedby={
                      errors.district
                        ? getErrorId("district")
                        : undefined
                    }
                    className="h-11 w-full rounded-xl border-border/70 bg-background/70 px-3.5 text-base shadow-xs md:text-sm dark:bg-input/20"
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
                    {districtItems.map((district) => (
                      <SelectItem key={district.value} value={district.value}>
                        {district.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.district ? (
                  <FieldError id={getErrorId("district")}>
                    {errors.district}
                  </FieldError>
                ) : null}
              </Field>

              {isOperator ? (
                <Field data-invalid={Boolean(errors.farmName)}>
                  <FieldLabel htmlFor={getFieldId("farmName")}>
                    {t("auth.farmGroupName")}
                  </FieldLabel>
                  <div className="relative">
                    <Sprout
                      className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
                      aria-hidden="true"
                    />
                    <Input
                      id={getFieldId("farmName")}
                      name="farmName"
                      type="text"
                      autoComplete="organization"
                      required={isOperator}
                      placeholder={t("auth.farmGroupNamePlaceholder")}
                      value={values.farmName}
                      onChange={(event) =>
                        updateField("farmName", event.target.value)
                      }
                      aria-invalid={Boolean(errors.farmName)}
                      aria-describedby={
                        errors.farmName
                          ? getErrorId("farmName")
                          : `${getFieldId("farmName")}-hint`
                      }
                      className={inputClass}
                    />
                  </div>
                  {errors.farmName ? (
                    <FieldError id={getErrorId("farmName")}>
                      {errors.farmName}
                    </FieldError>
                  ) : (
                    <FieldDescription id={`${getFieldId("farmName")}-hint`}>
                      {t("auth.farmGroupNameHelp")}
                    </FieldDescription>
                  )}
                </Field>
              ) : null}

              <Field
                data-invalid={Boolean(errors.photoUrl)}
                className="sm:col-span-2"
              >
                <FieldLabel htmlFor={getFieldId("photoUrl")}>
                  Photo URL
                </FieldLabel>
                <div className="relative">
                  <ImagePlus
                    className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
                    aria-hidden="true"
                  />
                  <Input
                    id={getFieldId("photoUrl")}
                    name="photoUrl"
                    type="url"
                    inputMode="url"
                    autoComplete="url"
                    placeholder="https://example.com/photo.jpg"
                    value={values.photoUrl}
                    onChange={(event) =>
                      updateField("photoUrl", event.target.value)
                    }
                    aria-invalid={Boolean(errors.photoUrl)}
                    aria-describedby={
                      errors.photoUrl
                        ? getErrorId("photoUrl")
                        : `${getFieldId("photoUrl")}-hint`
                    }
                    className={inputClass}
                  />
                </div>
                {errors.photoUrl ? (
                  <FieldError id={getErrorId("photoUrl")}>
                    {errors.photoUrl}
                  </FieldError>
                ) : (
                  <FieldDescription id={`${getFieldId("photoUrl")}-hint`}>
                    Optional. Use an http:// or https:// image URL; leave empty
                    to keep the default avatar.
                  </FieldDescription>
                )}
              </Field>

              <Separator className="sm:col-span-2" />

              <Field>
                <FieldLabel htmlFor={getFieldId("email")}>Email</FieldLabel>
                <div className="relative">
                  <AtSign
                    className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
                    aria-hidden="true"
                  />
                  <Input
                    id={getFieldId("email")}
                    name="email"
                    type="email"
                    readOnly
                    value={email}
                    aria-readonly="true"
                    className={readOnlyInputClass}
                  />
                </div>
                <FieldDescription>
                  Email is read-only and cannot be changed here.
                </FieldDescription>
              </Field>

              <Field>
                <FieldLabel htmlFor={getFieldId("role")}>Role</FieldLabel>
                <div className="relative">
                  <Lock
                    className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
                    aria-hidden="true"
                  />
                  <Input
                    id={getFieldId("role")}
                    name="role"
                    type="text"
                    readOnly
                    value={roleLabel}
                    aria-readonly="true"
                    className={readOnlyInputClass}
                  />
                </div>
                <FieldDescription>
                  Role is assigned to your account and cannot be changed here.
                </FieldDescription>
              </Field>
            </div>

            <div className="flex flex-col-reverse gap-3 border-t border-border/70 bg-muted/20 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <p className="max-w-md text-xs leading-relaxed text-muted-foreground">
                Submitting validates the form locally. No changes are sent to
                your account.
              </p>
              <div className="flex flex-col-reverse gap-2 sm:flex-row sm:items-center">
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleReset}
                  className="h-10 rounded-xl"
                >
                  <RotateCcw className="size-4" aria-hidden="true" />
                  Reset
                </Button>
                <Button
                  type="submit"
                  className="h-10 rounded-xl shadow-sm shadow-primary/25"
                >
                  <Save className="size-4" aria-hidden="true" />
                  {t("profile.saveChanges")}
                </Button>
              </div>
            </div>
          </form>
        </Card>
      </div>
    </motion.div>
  )
}

export { ProfileForm }
