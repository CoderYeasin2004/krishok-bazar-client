import type { Metadata } from "next"

import { AuthBackground } from "@/components/auth/auth-background"
import { AuthHeader } from "@/components/auth/auth-header"
import { LoginForm } from "@/components/auth/login-form"
import { Separator } from "@/components/ui/separator"

export const metadata: Metadata = {
  title: "Sign In",
  description:
    "Sign in to your Krishok Bazar account to pre-order fresh harvests from Bangladeshi farms.",
}

export default function LoginPage() {
  return (
    <section
      aria-labelledby="login-heading"
      className="relative isolate overflow-hidden"
    >
      <AuthBackground />

      <div className="mx-auto flex w-full max-w-6xl flex-col items-center px-4 py-10 sm:px-6 sm:py-14 lg:py-20">
        <div className="relative w-full max-w-md overflow-hidden rounded-[1.75rem] border border-border/80 bg-card/95 p-6 shadow-xl shadow-primary/5 backdrop-blur-sm sm:p-8">
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-primary via-chart-2 to-chart-5/70"
          />

          <AuthHeader
            headingId="login-heading"
            eyebrowKey="auth.login.eyebrow"
            titleKey="auth.login.title"
            subtitleKey="auth.login.subtitle"
          />

          <Separator className="my-6" />

          <LoginForm />
        </div>
      </div>
    </section>
  )
}
