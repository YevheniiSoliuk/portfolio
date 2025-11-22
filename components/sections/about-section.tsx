"use client"

import { Card } from "@/components/ui/card"
import { useTranslations } from "@/lib/i18n/use-translations"
import { personalInfo, education, languages } from "@/lib/data/personal-info"
import { useParams } from "next/navigation"
import type { Locale } from "@/lib/i18n/config"
import { GraduationCap, LanguagesIcon, MapPin } from "lucide-react"

export function AboutSection() {
  const t = useTranslations()
  const params = useParams()
  const locale = (params?.locale as Locale) || "en"

  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">{t.about.title}</h2>
          <p className="text-lg text-muted-foreground mb-12 text-center text-pretty">{personalInfo.bio[locale]}</p>

          <div className="grid md:grid-cols-2 gap-6">
            <Card className="p-6">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <GraduationCap className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold mb-4">{t.aboutSection.education}</h3>
                  <div className="space-y-4">
                    {education.map((edu) => (
                      <div key={edu.id}>
                        <p className="font-medium">{edu.degree}</p>
                        <p className="text-sm text-muted-foreground">{edu.institution}</p>
                        <p className="text-xs text-muted-foreground mt-1">
                          {edu.startDate} - {edu.endDate}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <LanguagesIcon className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold mb-4">{t.aboutSection.languages}</h3>
                  <div className="space-y-3">
                    {languages.map((lang) => (
                      <div key={lang.name} className="flex justify-between items-center">
                        <span className="font-medium">{lang.name}</span>
                        <span className="text-sm text-muted-foreground">{lang.level}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          </div>

          <Card className="p-6 mt-6">
            <div className="flex items-center gap-2 text-muted-foreground">
              <MapPin className="h-4 w-4" />
              <span>{personalInfo.location}</span>
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}
