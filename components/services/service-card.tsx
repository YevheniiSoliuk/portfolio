import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2, ArrowRight, Code, Smartphone, Blocks, Rocket, Shield, Zap } from "lucide-react"
import Link from "next/link"
import type { Service } from "@/lib/data/services-data"
import type { Locale } from "@/lib/i18n/config"
import { getTranslations } from "@/lib/i18n/translations"

interface ServiceCardProps {
  service: Service
  locale: Locale
  learnMoreText: string
}

const iconMap = {
  Code,
  Smartphone,
  Blocks,
  Rocket,
  Shield,
  Zap,
}

export function ServiceCard({ service, locale, learnMoreText }: ServiceCardProps) {
  const Icon = iconMap[service.icon as keyof typeof iconMap] || Code
  const t = getTranslations(locale);

  return (
    <Card className="flex flex-col h-full card-hover">
      <CardHeader>
        <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 transition-transform hover:scale-110">
          <Icon className="h-6 w-6 text-primary" />
        </div>
        <CardTitle className="text-balance">{service.title[locale]}</CardTitle>
        <CardDescription className="text-pretty">{service.description[locale]}</CardDescription>
      </CardHeader>
      <CardContent className="flex-1">
        <div className="space-y-4">
          <div>
            <h4 className="font-semibold mb-2 text-sm">{t.services.keyFeatures}:</h4>
            <ul className="space-y-2">
              {service.features[locale].slice(0, 4).map((feature, idx) => (
                <li key={idx} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-2 text-sm">{t.services.technologies}</h4>
            <div className="flex flex-wrap gap-1">
              {service.technologies.slice(0, 5).map((tech) => (
                <Badge key={tech} variant="secondary" className="text-xs">
                  {tech}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
      <CardFooter className="flex flex-col gap-3">
        <div className="w-full text-center py-2 bg-muted rounded-lg">
          <p className="text-sm font-semibold">{service.pricing[locale]}</p>
        </div>
        <Button variant="outline" className="w-full bg-transparent group" asChild>
          <Link href={`/${locale}/services#contact`}>
            {learnMoreText}
            <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  )
}
