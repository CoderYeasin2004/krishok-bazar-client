
"use client"

import { useState, type FormEvent } from "react"
import {
  ImagePlus,
  Info,
  Leaf,
  MapPin,
  Package,
  RotateCcw,
  Save,
  Sprout,
  Truck,
  UserRound,
  Wallet,
  Weight,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import type { AddBatchFormData } from "@/lib/types/operator-add-batch"

const districts = [
  "Bagerhat", "Bandarban", "Barguna", "Barishal", "Bhola",
  "Bogura", "Brahmanbaria", "Chandpur", "Chapainawabganj",
  "Chattogram", "Chuadanga", "Cox's Bazar", "Cumilla",
  "Dhaka", "Dinajpur", "Faridpur", "Feni", "Gaibandha",
  "Gazipur", "Gopalganj", "Habiganj", "Jamalpur",
  "Jashore", "Jhalokati", "Jhenaidah", "Joypurhat",
  "Khagrachhari", "Khulna", "Kishoreganj", "Kurigram",
  "Kushtia", "Lakshmipur", "Lalmonirhat", "Madaripur",
  "Magura", "Manikganj", "Meherpur", "Moulvibazar",
  "Munshiganj", "Mymensingh", "Naogaon", "Narail",
  "Narayanganj", "Narsingdi", "Natore", "Netrokona",
  "Nilphamari", "Noakhali", "Pabna", "Panchagarh",
  "Patuakhali", "Pirojpur", "Rajbari", "Rajshahi",
  "Rangamati", "Rangpur", "Satkhira", "Shariatpur",
  "Sherpur", "Sirajganj", "Sunamganj", "Sylhet",
  "Tangail", "Thakurgaon",
]

const initialForm: AddBatchFormData = {
  crop: "",
  title: "",
  description: "",
  district: "",
  harvestDate: "",
  totalKg: "",
  pricePerKg: "",
  minOrderKg: "",
  deliveryCharge: "",
  imageUrl: "",
}

type FormSectionProps = {
  title: string
  description: string
  icon: React.ElementType
  children: React.ReactNode
}

function FormSection({
  title,
  description,
  icon: Icon,
  children,
}: FormSectionProps) {
  return (
    <section className="rounded-2xl border bg-card p-5 shadow-sm sm:p-6">
      <div className="mb-6 flex items-start gap-3">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <Icon className="size-5" />
        </div>

        <div>
          <h2 className="font-semibold">{title}</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {description}
          </p>
        </div>
      </div>

      <div className="space-y-5">{children}</div>
    </section>
  )
}

type FieldProps = {
  label: string
  required?: boolean
  hint?: string
  children: React.ReactNode
}

function Field({ label, required, hint, children }: FieldProps) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium">
        {label}
        {required && <span className="ml-1 text-destructive">*</span>}
      </label>

      {children}

      {hint && (
        <p className="text-xs text-muted-foreground">{hint}</p>
      )}
    </div>
  )
}

const inputClass =
  "h-11 w-full rounded-lg border border-input bg-background px-3 text-sm outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/15"

const textareaClass =
  "min-h-28 w-full resize-y rounded-lg border border-input bg-background px-3 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/15"

export function AddBatchForm() {
  const [form, setForm] = useState<AddBatchFormData>(initialForm)

  const updateField = (
    field: keyof AddBatchFormData,
    value: string,
  ) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }))
  }

  const handleReset = () => {
    setForm(initialForm)
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
  }

  return (
    <div className="mx-auto w-full max-w-5xl space-y-7 pb-10">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm text-muted-foreground">
            <Sprout className="size-4 text-primary" />
            <span>Operator Dashboard</span>
            <span>/</span>
            <span className="text-foreground">Add Batch</span>
          </div>

          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Add New Batch
          </h1>

          <p className="mt-2 text-sm text-muted-foreground">
            Add your crop details and make it available for buyers.
          </p>
        </div>

        <Button
          type="button"
          variant="outline"
          onClick={handleReset}
          className="w-fit gap-2"
        >
          <RotateCcw className="size-4" />
          Reset Form
        </Button>
      </div>

      {/* Information Notice */}
      <div className="flex gap-3 rounded-xl border border-primary/20 bg-primary/5 p-4">
        <Info className="mt-0.5 size-5 shrink-0 text-primary" />

        <div>
          <p className="text-sm font-medium">Before adding a batch</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Provide accurate crop, quantity, pricing and harvest
            information so buyers can make informed decisions.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Crop Information */}
        <FormSection
          title="Crop Information"
          description="Basic information about the crop you want to sell."
          icon={Leaf}
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Crop Category" required hint="Crop options will be loaded from the server later.">
              <select
                required
                value={form.crop}
                onChange={(event) => updateField("crop", event.target.value)}
                className={cn(inputClass, "text-muted-foreground")}
              >
                <option value="">Select a crop</option>
              </select>
            </Field>

            <Field label="Batch Title" required>
              <input
                required
                value={form.title}
                onChange={(event) => updateField("title", event.target.value)}
                placeholder="e.g. Fresh Premium Miniket Rice"
                className={inputClass}
              />
            </Field>
          </div>

          <Field label="Description" required>
            <textarea
              required
              value={form.description}
              onChange={(event) => updateField("description", event.target.value)}
              placeholder="Describe your crop quality, farming method and other details..."
              className={textareaClass}
            />
          </Field>

          <Field
            label="Crop Image URL"
            hint="Paste a publicly accessible image URL. Image upload can be integrated later."
          >
            <div className="relative">
              <ImagePlus className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="url"
                value={form.imageUrl}
                onChange={(event) => updateField("imageUrl", event.target.value)}
                placeholder="https://example.com/crop-image.jpg"
                className={cn(inputClass, "pl-10")}
              />
            </div>
          </Field>

          {form.imageUrl && (
            <div className="overflow-hidden rounded-xl border bg-muted">
              <img
                src={form.imageUrl}
                alt="Crop preview"
                className="h-52 w-full object-cover"
                onError={(event) => {
                  event.currentTarget.style.display = "none"
                }}
              />
            </div>
          )}
        </FormSection>

        {/* Location & Harvest */}
        <FormSection
          title="Location & Harvest"
          description="Where and when will your crop be available?"
          icon={MapPin}
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="District" required>
              <select
                required
                value={form.district}
                onChange={(event) => updateField("district", event.target.value)}
                className={inputClass}
              >
                <option value="">Select your district</option>
                {districts.map((district) => (
                  <option key={district} value={district}>
                    {district}
                  </option>
                ))}
              </select>
            </Field>

            <Field label="Expected Harvest Date" required>
              <input
                required
                type="date"
                min={new Date().toLocaleDateString("en-CA")}
                value={form.harvestDate}
                onChange={(event) => updateField("harvestDate", event.target.value)}
                className={inputClass}
              />
            </Field>
          </div>
        </FormSection>

        {/* Quantity & Pricing */}
        <FormSection
          title="Quantity & Pricing"
          description="Set the available quantity and your selling price."
          icon={Wallet}
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Total Quantity (KG)" required>
              <div className="relative">
                <Weight className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  required
                  type="number"
                  min="1"
                  value={form.totalKg}
                  onChange={(event) => updateField("totalKg", event.target.value)}
                  placeholder="e.g. 500"
                  className={cn(inputClass, "pl-10 pr-12")}
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
                  KG
                </span>
              </div>
            </Field>

            <Field label="Price Per KG (৳)" required>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
                  ৳
                </span>
                <input
                  required
                  type="number"
                  min="1"
                  value={form.pricePerKg}
                  onChange={(event) => updateField("pricePerKg", event.target.value)}
                  placeholder="e.g. 45"
                  className={cn(inputClass, "pl-8")}
                />
              </div>
            </Field>

            <Field label="Minimum Order (KG)" required>
              <input
                required
                type="number"
                min="1"
                value={form.minOrderKg}
                onChange={(event) => updateField("minOrderKg", event.target.value)}
                placeholder="e.g. 20"
                className={inputClass}
              />
            </Field>

            <Field
              label="Delivery Charge (৳)"
              hint="Enter 0 if delivery is free."
            >
              <div className="relative">
                <Truck className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="number"
                  min="0"
                  value={form.deliveryCharge}
                  onChange={(event) => updateField("deliveryCharge", event.target.value)}
                  placeholder="e.g. 100"
                  className={cn(inputClass, "pl-10")}
                />
              </div>
            </Field>
          </div>
        </FormSection>

        {/* Operator Information */}
        <FormSection
          title="Operator Information"
          description="Your account information will be associated with this batch."
          icon={UserRound}
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border bg-muted/40 p-4">
              <div className="mb-2 flex items-center gap-2 text-sm text-muted-foreground">
                <UserRound className="size-4" />
                Operator Name
              </div>
              <p className="text-sm font-medium">Loaded from your account</p>
            </div>

            <div className="rounded-xl border bg-muted/40 p-4">
              <div className="mb-2 flex items-center gap-2 text-sm text-muted-foreground">
                <Package className="size-4" />
                Account Status
              </div>
              <p className="text-sm font-medium">Verification status will appear here</p>
            </div>
          </div>
        </FormSection>

        {/* Form Actions */}
        <div className="flex flex-col-reverse gap-3 border-t pt-5 sm:flex-row sm:justify-end">
          <Button
            type="button"
            variant="outline"
            onClick={handleReset}
            className="gap-2"
          >
            <RotateCcw className="size-4" />
            Reset
          </Button>

          <Button type="submit" disabled className="gap-2">
            <Save className="size-4" />
            Save Batch
          </Button>
        </div>
      </form>
    </div>
  )
}
