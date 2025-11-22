"use client"
import { useParams, usePathname, useRouter } from "next/navigation"
import { useTheme } from "next-themes"
import { Languages } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { locales, localeNames, type Locale } from "@/lib/i18n/config"
import { useTranslations } from "@/lib/i18n/use-translations"

export function LanguageSwitcher() {
  const params = useParams()
  const pathname = usePathname()
  const router = useRouter()
  const { theme } = useTheme()
  const t = useTranslations()

  const currentLocale = (params?.locale as Locale) || "en"

  const switchLocale = (newLocale: Locale) => {
    const segments = pathname.split("/")
    segments[1] = newLocale
    router.push(segments.join("/"))
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="w-9 h-9 cursor-pointer group">
          <Languages className="h-4 w-4 group-hover:text-indigo-600 group-hover:dark:text-indigo-400" />
          <span className="sr-only">{t.languages.switch}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className={`bg-white ${theme === "dark" && 'dark:bg-gray-900'}`}>
        {locales.map((locale) => (
          <DropdownMenuItem
            key={locale}
            onClick={() => switchLocale(locale)}
            className={
              currentLocale === locale
                ? "text-indigo-600 dark:text-indigo-400 hover:text-indigo-600 hover:dark:text-indigo-400"
                : "hover:text-indigo-600 hover:dark:text-indigo-400 hover:cursor-pointer"
            }
          >
            {localeNames[locale]}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
