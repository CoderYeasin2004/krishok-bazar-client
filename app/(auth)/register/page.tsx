import type { Metadata } from "next"

import { AuthBackground } from "@/components/auth/auth-background"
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
      <AuthBackground />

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
