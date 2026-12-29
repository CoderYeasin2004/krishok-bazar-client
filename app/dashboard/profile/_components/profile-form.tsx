"use client"

import * as React from "react"
import {
  AtSign,
  Lock,
  MapPin,
  Phone,
  RotateCcw,
  Save,
  Sprout,
  Upload,
  UserRound,
  X,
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
import { authClient } from "@/lib/auth-client"
import type { AuthRole } from "@/lib/auth-client"
import type { TranslationKey } from "@/lib/i18n"
import { updateProfile } from "@/lib/api/profile"
import type {
  ProfileField,
  ProfileFormErrors,
  ProfileFormProps,
  ProfileFormValues,
  ProfileSessionUser,
} from "@/lib/types/profile"

import { profileDistricts } from "./profile-options"

const easeOut: [number, number, number, number] = [0.22, 1, 0.36, 1]

const MAX_IMAGE_SIZE_BYTES = 5 * 1024 * 1024
const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"]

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

type ProfileFormFieldId = ProfileField | "email" | "role" | "photoUrl"

const fieldOrder: ProfileField[] = ["name", "address", "phone", "district", "farmName"]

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
    address: getString(user.address).trim(),
    phone: getString(user.phone).trim(),
    district: getString(user.district).trim(),
    farmName: getFarmName(user),
  }
}

function isValidBangladeshiPhone(value: string) {
  const normalized = value.replace(/[\s-]/g, "")

  return /^(?:\+?880|0)1[3-9]\d{8}$/.test(normalized)
}

function validateImageFile(file: File) {
  if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
    return "Only JPG, PNG, WebP, or GIF images are allowed."
  }

  if (file.size > MAX_IMAGE_SIZE_BYTES) {
    return "Image size must be 5 MB or less."
  }

  return null
}

function ProfileForm({ user, role }: ProfileFormProps) {
  const { t, language } = useTranslation()
  const idPrefix = React.useId()
  const fileInputRef = React.useRef<HTMLInputElement>(null)

  const initialValues = React.useMemo(() => getInitialValues(user), [user])
  const [values, setValues] =
    React.useState<ProfileFormValues>(initialValues)
  const [errors, setErrors] = React.useState<ProfileFormErrors>({})
  const [selectedFile, setSelectedFile] = React.useState<File | null>(null)
  const [imagePreviewUrl, setImagePreviewUrl] = React.useState<string | null>(null)
  const [imageError, setImageError] = React.useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = React.useState(false)

  React.useEffect(() => {
    return () => {
      if (imagePreviewUrl) {
        URL.revokeObjectURL(imagePreviewUrl)
      }
    }
  }, [imagePreviewUrl])

  const getFieldId = React.useCallback(
    (field: ProfileFormFieldId) => `${idPrefix}-${field}`,
    [idPrefix]
  )

  const getErrorId = React.useCallback(
    (field: ProfileField | "photoUrl") => `${getFieldId(field)}-error`,
    [getFieldId]
  )

  const districtItems = React.useMemo(() => {
    const items = profileDistricts.map((district) => ({
      value: district.value,
      label: language === "bn" ? district.labelBn : district.labelEn,
    }))

    if (
      initialValues.district &&
      !profileDistricts.some((d) => d.value === initialValues.district)
    ) {
      return [
        { value: initialValues.district, label: initialValues.district },
        ...items,
      ]
    }

    return items
  }, [initialValues.district, language])

  const displayName = values.name.trim() || t("nav.account")
  const email = getString(user.email).trim() || "—"
  const roleLabel = t(roleLabelKeys[role])
  const isOperator = role === "operator"
  const previewPhotoUrl = imagePreviewUrl ?? (getString(user.image).trim() || null)

  function updateField(field: ProfileField, value: string) {
    setValues((current) => ({ ...current, [field]: value }))
    setErrors((current) =>
      current[field] ? { ...current, [field]: undefined } : current
    )
  }

  function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0] ?? null
    setSelectedFile(file)

    if (imagePreviewUrl) {
      URL.revokeObjectURL(imagePreviewUrl)
    }

    if (file) {
      setImagePreviewUrl(URL.createObjectURL(file))
      setImageError(validateImageFile(file))
    } else {
      setImagePreviewUrl(null)
      setImageError(null)
    }
  }

  function validate() {
    const nextErrors: ProfileFormErrors = {}

    if (!values.name.trim()) {
      nextErrors.name = t("validation.required.fullName")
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

    let nextImageError: string | null = null

    if (selectedFile) {
      nextImageError = validateImageFile(selectedFile)
    }

    return { errors: nextErrors, imageError: nextImageError }
  }

  function handleReset() {
    setValues(initialValues)
    setErrors({})
    setSelectedFile(null)

    if (imagePreviewUrl) {
      URL.revokeObjectURL(imagePreviewUrl)
      setImagePreviewUrl(null)
    }

    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (isSubmitting) {
      return
    }

    const { errors: nextErrors, imageError: nextImageError } = validate()
    setErrors(nextErrors)
    setImageError(nextImageError)

    const firstInvalid = fieldOrder.find((field) => nextErrors[field])

    if (firstInvalid) {
      document.getElementById(getFieldId(firstInvalid))?.focus()
      return
    }

    if (nextImageError) {
      document.getElementById(getFieldId("photoUrl"))?.focus()
      return
    }

    const formData = new FormData()

    if (selectedFile) {
      formData.append("profileImage", selectedFile)
    }

    formData.append("name", values.name.trim())
    formData.append("phone", values.phone.trim())
    formData.append("district", values.district.trim())
    formData.append("address", values.address.trim())

    if (isOperator) {
      formData.append("farmName", values.farmName.trim())
    }

    setIsSubmitting(true)

    try {
      await updateProfile(formData)
      toast.add({
        type: "success",
        title: t("profile.saved"),
      })
      await authClient.getSession()
    } catch (caughtError) {
      toast.add({
        type: "error",
        title: t("toast.error"),
        description:
          caughtError instanceof Error
            ? caughtError.message
            : t("toast.networkError"),
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: easeOut, delay: 0.08 }}
      className="flex flex-col gap-4"
    >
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

            <div className="flex min-w-0 items-center gap-3">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-muted/70 text-muted-foreground">
                <AtSign className="size-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <dt className="text-xs text-muted-foreground">Address</dt>
                <dd className="mt-0.5 truncate font-medium text-foreground">
                  {values.address.trim() || "—"}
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
              Changes are saved to your account. The avatar preview updates when
              you select a new image.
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
                  disabled={isSubmitting}
                />
                {errors.name ? (
                  <FieldError id={getErrorId("name")}>
                    {errors.name}
                  </FieldError>
                ) : null}
              </Field>

              <Field data-invalid={Boolean(errors.address)}>
                <FieldLabel htmlFor={getFieldId("address")}>
                  {t("profile.address")}
                </FieldLabel>
                <div className="relative">
                  <MapPin
                    className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
                    aria-hidden="true"
                  />
                  <Input
                    id={getFieldId("address")}
                    name="address"
                    type="text"
                    autoComplete="street-address"
                    placeholder={t("forms.placeholders.address")}
                    value={values.address}
                    onChange={(event) =>
                      updateField("address", event.target.value)
                    }
                    aria-invalid={Boolean(errors.address)}
                    aria-describedby={
                      errors.address ? getErrorId("address") : undefined
                    }
                    className={inputClass}
                    disabled={isSubmitting}
                  />
                </div>
                {errors.address ? (
                  <FieldError id={getErrorId("address")}>
                    {errors.address}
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
                    disabled={isSubmitting}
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
                  disabled={isSubmitting}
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
                      disabled={isSubmitting}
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
                data-invalid={Boolean(imageError)}
                className="sm:col-span-2"
              >
                <FieldLabel htmlFor={getFieldId("photoUrl")}>
                  {t("profile.image")}
                </FieldLabel>
                <div className="flex flex-wrap items-center gap-3">
                  <input
                    id={getFieldId("photoUrl")}
                    name="profileImage"
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/gif"
                    onChange={handleFileChange}
                    ref={fileInputRef}
                    className="sr-only"
                    disabled={isSubmitting}
                    aria-invalid={Boolean(imageError)}
                    aria-describedby={
                      imageError
                        ? getErrorId("photoUrl")
                        : `${getFieldId("photoUrl")}-hint`
                    }
                  />
                  <Button
                    type="button"
                    variant="outline"
                    className="h-11 rounded-xl"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={isSubmitting}
                  >
                    <Upload className="size-4" aria-hidden="true" />
                    {selectedFile
                      ? t("profile.changeImage")
                      : t("profile.selectImage")}
                  </Button>
                  {selectedFile ? (
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="size-11 rounded-xl"
                      onClick={handleReset}
                      aria-label={t("profile.removeImage")}
                      disabled={isSubmitting}
                    >
                      <X className="size-4" aria-hidden="true" />
                    </Button>
                  ) : null}
                  <span className="text-xs text-muted-foreground">
                    {selectedFile
                      ? selectedFile.name
                      : t("profile.imageHint")}
                  </span>
                </div>
                {imageError ? (
                  <FieldError id={getErrorId("photoUrl")}>
                    {imageError}
                  </FieldError>
                ) : (
                  <FieldDescription id={`${getFieldId("photoUrl")}-hint`}>
                    {t("profile.imageHelp")}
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
                {t("profile.submitHint")}
              </p>
              <div className="flex flex-col-reverse gap-2 sm:flex-row sm:items-center">
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleReset}
                  className="h-10 rounded-xl"
                  disabled={isSubmitting}
                >
                  <RotateCcw className="size-4" aria-hidden="true" />
                  {t("profile.reset")}
                </Button>
                <Button
                  type="submit"
                  className="h-10 rounded-xl shadow-sm shadow-primary/25"
                  disabled={isSubmitting}
                >
                  <Save className="size-4" aria-hidden="true" />
                  {isSubmitting ? t("profile.saving") : t("profile.saveChanges")}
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