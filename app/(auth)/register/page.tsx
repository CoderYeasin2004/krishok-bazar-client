import type { Metadata } from "next"

import { AuthHeader } from "@/components/auth/auth-header"
import { RegisterForm } from "@/components/auth/register-form"
import { Separator } from "@/components/ui/separator"

export const metadata: Metadata = {
  title: "Register",
  description:
    "Create a Krishok Bazar account as a buyer or a farmer group operator.",
}

export default function RegisterPage() {
  return (
    <section
      aria-labelledby="register-heading"
      className="relative isolate overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute inset-0 bg-linear-to-b from-accent/70 via-background to-background dark:from-secondary/50 dark:via-background dark:to-background" />
        <div className="absolute -top-28 left-1/2 size-[26rem] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl dark:bg-primary/15" />
        <div className="absolute top-1/3 -left-24 size-72 rounded-full bg-chart-2/10 blur-3xl" />
        <div className="absolute right-0 bottom-0 size-80 translate-x-1/3 rounded-full bg-chart-5/10 blur-3xl dark:bg-chart-5/15" />
      </div>

      <div className="mx-auto flex w-full max-w-6xl flex-col items-center px-4 py-10 sm:px-6 sm:py-14 lg:py-20">
        <div className="relative w-full max-w-2xl overflow-hidden rounded-[1.75rem] border border-border/80 bg-card/95 p-5 shadow-xl shadow-primary/5 backdrop-blur-sm sm:p-8">
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-primary via-chart-2 to-chart-5/70"
          />

          <AuthHeader
            headingId="register-heading"
            eyebrowKey="auth.register.eyebrow"
            titleKey="auth.register.title"
            subtitleKey="auth.register.subtitle"
          />

          <Separator className="my-6" />

          <RegisterForm />
        </div>
      </div>
    </section>
  )
}
