import type { TransactionStatus } from "@/lib/types/admin-transactions"

const transactionStatusOptions: {
  value: TransactionStatus
  label: string
}[] = [
  { value: "VALID", label: "VALID" },
  { value: "FAILED", label: "FAILED" },
  { value: "CANCELLED", label: "CANCELLED" },
]

const transactionStatusLabels = Object.fromEntries(
  transactionStatusOptions.map((option) => [option.value, option.label])
) as Record<TransactionStatus, string>

export { transactionStatusLabels, transactionStatusOptions }
