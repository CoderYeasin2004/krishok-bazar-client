function PublicBatchesBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      <div className="absolute -top-32 left-1/2 h-72 w-[52rem] -translate-x-1/2 rounded-[100%] bg-primary/5 blur-3xl dark:bg-primary/10" />
      <div className="absolute right-0 bottom-0 size-72 translate-x-1/3 rounded-full bg-chart-5/10 blur-3xl" />
      <div className="absolute -bottom-24 -left-20 size-72 rounded-full bg-chart-2/5 blur-3xl dark:bg-chart-2/10" />
    </div>
  )
}

export { PublicBatchesBackdrop }
