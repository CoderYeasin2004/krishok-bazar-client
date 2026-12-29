"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { useTranslation } from "@/components/language-provider"

import { Spinner } from "@/components/ui/spinner"
import { authClient } from "@/lib/auth-client"
import { HarvestChat } from "@/components/ai/harvest-chat"

export default function AiAssistantPage() {
  const { t } = useTranslation()
  const router = useRouter()
  const { data: session, isPending } = authClient.useSession()
  const user = session?.user

  React.useEffect(() => {
    if (isPending) {
      return
    }

    if (!user) {
      router.replace("/login")
      return
    }
  }, [isPending, router, user])

  if (isPending || !user) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="flex min-h-[calc(100svh-6.5rem)] items-center justify-center gap-2 text-sm text-muted-foreground"
      >
        <Spinner className="size-4" aria-hidden="true" />
          <span>{t("aiAssistant.checkingAccess")}</span>
      </div>
    )
  }

  return <HarvestChat />
}
