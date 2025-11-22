import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { getProject, projectsData } from "@/lib/data/projects-data"
import { getTranslations } from "@/lib/i18n/translations"
import type { Locale } from "@/lib/i18n/config"
import { ArrowLeft, Building2, Calendar, User, CheckCircle2, Lightbulb, Target } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { notFound } from "next/navigation"

export async function generateStaticParams() {
  const params: { locale: Locale; id: string }[] = []
  const locales: Locale[] = ["en", "pl", "ua"]

  locales.forEach((locale) => {
    projectsData.forEach((project) => {
      params.push({ locale, id: project.id })
    })
  })

  return params
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ locale: Locale; id: string }> }) {
  const { locale, id } = await params
  const project = getProject(id)
  const t = getTranslations(locale)

  if (!project) {
    notFound()
  }

  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="py-20">
        <article className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <Button variant="ghost" asChild className="mb-8">
              <Link href={`/${locale}/projects`}>
                <ArrowLeft className="mr-2 h-4 w-4" />
                {t.projectDetail.backToProjects}
              </Link>
            </Button>

            <div className="mb-8">
              <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground mb-4">
                <div className="flex items-center gap-1">
                  <Building2 className="h-4 w-4" />
                  <span>{project.company}</span>
                </div>
                <span>•</span>
                <div className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  <span>{project.year}</span>
                </div>
                <span>•</span>
                <div className="flex items-center gap-1">
                  <User className="h-4 w-4" />
                  <span>{project.role}</span>
                </div>
              </div>

              <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance">{project.name}</h1>

              <p className="text-xl text-muted-foreground mb-6 text-pretty">{project.fullDescription[locale]}</p>

              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <Badge key={tag} variant="secondary">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="relative h-[400px] rounded-lg overflow-hidden mb-12 bg-muted">
              <Image
                src={project.images[0] || "/placeholder.svg"}
                alt={project.name}
                fill
                className="object-cover"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-12">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="h-5 w-5 text-primary" />
                    {t.projectDetail.challenges}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {project.challenges[locale].map((challenge, idx) => (
                      <li key={idx} className="flex gap-2 text-sm text-muted-foreground">
                        <span className="text-primary mt-1">•</span>
                        <span>{challenge}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Lightbulb className="h-5 w-5 text-primary" />
                    {t.projectDetail.solutions}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {project.solutions[locale].map((solution, idx) => (
                      <li key={idx} className="flex gap-2 text-sm text-muted-foreground">
                        <span className="text-primary mt-1">•</span>
                        <span>{solution}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>

            <Card className="mb-12">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary" />
                  {t.projectDetail.resultsImpact}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="grid md:grid-cols-2 gap-4">
                  {project.results[locale].map((result, idx) => (
                    <li key={idx} className="flex gap-2 text-sm">
                      <CheckCircle2 className="h-5 w-5 text-green-500 shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{result}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>{t.projectDetail.technologiesUsed}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <Badge key={tech} variant="outline">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  )
}
