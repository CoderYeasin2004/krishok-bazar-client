const countFormatter = new Intl.NumberFormat("en-US")

const compactFormatter = new Intl.NumberFormat("en-US", {
  notation: "compact",
  maximumFractionDigits: 1,
})

const bdtFormatter = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 0,
})

/** Formats a whole number such as a user or batch count. */
function formatCount(value: number) {
  return countFormatter.format(value)
}

/** Formats a BDT amount, optionally abbreviated for chart axes. */
function formatBdt(value: number, options?: { compact?: boolean }) {
  const amount = options?.compact
    ? compactFormatter.format(value)
    : bdtFormatter.format(value)

  return `৳${amount}`
}

export { formatBdt, formatCount }
