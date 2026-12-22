import type { PaymentStatus } from "@/lib/types/user-payments"

const paymentStatusOptions: { value: PaymentStatus; label: string }[] = [
  { value: "VALID", label: "VALID" },
  { value: "FAILED", label: "FAILED" },
  { value: "CANCELLED", label: "CANCELLED" },
]

const paymentStatusLabels = Object.fromEntries(
  paymentStatusOptions.map((option) => [option.value, option.label])
) as Record<PaymentStatus, string>

export { paymentStatusLabels, paymentStatusOptions }
