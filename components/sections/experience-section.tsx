"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useTranslations } from "@/lib/i18n/use-translations"
import { workExperience } from "@/lib/data/personal-info"
import { Briefcase } from "lucide-react"

export function ExperienceSection() {
  const t = useTranslations()

  const formatDate = (dateString: string | null, current: boolean) => {
    if (current) return t.experience.present
    if (!dateString) return ""
    const [year, month] = dateString.split("-")
    return `${month}/${year}`
  }

  return (
    <div className="container mx-auto px-4">
      <div className="max-w-4xl mx-auto">
        <div className="space-y-6">
          {workExperience.map((exp, index) => (
            <Card key={exp.id} className="p-6 relative">
              {index !== workExperience.length - 1 && (
                <div className="absolute left-11 top-18 -bottom-6 w-px bg-border hidden md:block" />
              )}

              <div className="flex gap-4">
                <div className="shrink-0">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <Briefcase className="h-6 w-6 text-primary" />
                  </div>
                </div>

                <div className="flex-1">
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                    <div>
                      <h3 className="text-xl font-semibold">{exp.position}</h3>
                      <p className="text-muted-foreground">{exp.company}</p>
                    </div>
                    <Badge variant="secondary">
                      {formatDate(exp.startDate, false)} - {formatDate(exp.endDate, exp.current)}
                    </Badge>
                  </div>

                  <p className="text-sm text-muted-foreground mb-4">{exp.location}</p>

                  <ul className="space-y-2">
                    {exp.responsibilities.map((resp, idx) => (
                      <li key={idx} className="text-sm text-muted-foreground flex gap-2">
                        <span className="text-primary mt-1">•</span>
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
