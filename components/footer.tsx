"use client"

import Link from "next/link"
import { useParams } from "next/navigation"
import { useTranslations } from "@/lib/i18n/use-translations"
import { personalInfo } from "@/lib/data/personal-info"
import { Github, Linkedin, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Locale } from "@/lib/i18n/config"

export function Footer() {
  const t = useTranslations()
  const params = useParams()
  const locale = (params?.locale as Locale) || "en"
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t bg-muted/30">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="font-bold text-lg mb-4">{personalInfo.name}</h3>
            <p className="text-sm text-muted-foreground mb-4">{personalInfo.title}</p>
            <p className="text-sm text-muted-foreground">{personalInfo.location}</p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">{t.footerSection.quickLinks}</h3>
            <div className="flex flex-col gap-2">
              <Link
                href={`/${locale}#about`}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                {t.nav.about}
              </Link>
              <Link
                href={`/${locale}/experience`}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                {t.nav.experience}
              </Link>
              <Link
                href={`/${locale}/projects`}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                {t.nav.projects}
              </Link>
              <Link
                href={`/${locale}/blog`}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                {t.nav.blog}
              </Link>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4">{t.footerSection.connect}</h3>
            <div className="flex gap-2">
              <Button variant="ghost" size="icon" asChild>
                <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                  <Github className="h-5 w-5" />
                </a>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                  <Linkedin className="h-5 w-5" />
                </a>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <a href={`mailto:${personalInfo.email}`} aria-label="Email">
                  <Mail className="h-5 w-5" />
                </a>
              </Button>
            </div>
          </div>
        </div>

        <div className="border-t pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>
            © {currentYear} {personalInfo.name}. {t.footer.rights}.
          </p>
          <p>{t.footer.builtWith}</p>
        </div>
      </div>
    </footer>
  )
}