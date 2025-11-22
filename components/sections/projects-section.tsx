"use client"

import { Button } from "@/components/ui/button"
import { useTranslations } from "@/lib/i18n/use-translations"
import { ArrowRight } from "lucide-react"
import Link from "next/link"
import { useParams } from "next/navigation"
import type { Locale } from "@/lib/i18n/config"
import { ProjectCard } from "@/components/projects/project-card"
import { getFeaturedProjects } from "@/lib/data/projects-data"

export function ProjectsSection() {
  const t = useTranslations()
  const params = useParams()
  const locale = (params?.locale as Locale) || "en"

  const featuredProjects = getFeaturedProjects().slice(0, 3)

  return (
    <section id="projects" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">{t.projects.title}</h2>
          <p className="text-lg text-muted-foreground mb-12 text-center">{t.sectionsHome.projectsDescription}</p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {featuredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                viewProjectText={t.projects.viewProject}
              />
            ))}
          </div>

          <div className="text-center">
            <Button size="lg" asChild>
              <Link href={`/${locale}/projects`}>
                {t.projects.viewAll}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
