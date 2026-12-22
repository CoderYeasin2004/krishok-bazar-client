import { OperatorOverview } from "./_components/operator-overview"

export default function OperatorDashboardPage() {
  return (
    <div className="relative isolate min-h-[calc(100svh-6.5rem)] bg-linear-to-b from-background via-background to-secondary/40">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-72 bg-[radial-gradient(60%_100%_at_50%_0%,var(--accent),transparent_75%)] opacity-70"
      />

      <div className="mx-auto flex w-full max-w-[86rem] flex-col gap-4 px-3 py-5 sm:px-5 lg:px-6 lg:py-8">
        <OperatorOverview />
      </div>
    </div>
  )
}
