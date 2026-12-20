"use client"

import { useEffect } from "react"
import { usePathname } from "next/navigation"

import { useTranslation } from "@/components/language-provider"

function LocalizedMetadata() {
  const pathname = usePathname()
  const { language, t } = useTranslation()

  useEffect(() => {
    const isAboutPage = pathname === "/about"
    const expectedTitle = isAboutPage
      ? t("meta.about.title")
      : t("meta.site.title")
    const expectedDescription = isAboutPage
      ? t("meta.about.description")
      : t("meta.site.description")

    function syncMetadata() {
      if (document.title !== expectedTitle) {
        document.title = expectedTitle
      }

      const description = document.querySelector<HTMLMetaElement>(
        'meta[name="description"]'
      )

      if (description && description.content !== expectedDescription) {
        description.content = expectedDescription
      }
    }

    syncMetadata()

    const observer = new MutationObserver(syncMetadata)
    observer.observe(document.head, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: ["content"],
    })

    return () => {
      observer.disconnect()
    }
  }, [language, pathname, t])

  return null
}

export { LocalizedMetadata }
