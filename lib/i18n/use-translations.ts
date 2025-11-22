"use client"

import { useParams } from "next/navigation"
import { getTranslations } from "./translations"
import type { Locale } from "./config"

export function useTranslations() {
  const params = useParams()
  const locale = (params?.locale as Locale) || "en"
  return getTranslations(locale)
}
