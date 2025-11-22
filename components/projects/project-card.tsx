"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Calendar, Building2 } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { useParams } from "next/navigation"
import { useTranslations } from "@/lib/i18n/use-translations"
import type { Project } from "@/lib/data/projects-data"
import type { Locale } from "@/lib/i18n/config"

interface ProjectCardProps {
  project: Project
  viewProjectText?: string
}

export function ProjectCard({ project, viewProjectText }: ProjectCardProps) {
  const params = useParams()
  const locale = (params?.locale as Locale) || "en"
  const t = useTranslations()

  return (
    <Card className="flex flex-col h-full overflow-hidden group card-hover">
      <div className="relative h-48 overflow-hidden bg-muted">
        <Image
          src={project.images[0] || "/placeholder.svg"}
          alt={project.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>
      <CardHeader>
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
          <Building2 className="h-4 w-4" />
          <span>{project.company}</span>
          <span>•</span>
          <Calendar className="h-4 w-4" />
          <span>{project.year}</span>
        </div>
        <CardTitle className="text-balance">{project.name}</CardTitle>
        <CardDescription className="text-pretty">{project.description[locale]}</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col justify-end">
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tags.slice(0, 4).map((tag) => (
            <Badge key={tag} variant="secondary">
              {tag}
            </Badge>
          ))}
        </div>
        <Button variant="outline" className="w-full bg-transparent group" asChild>
          <Link href={`/${locale}/projects/${project.id}`}>
            {viewProjectText || t.projects.viewProject}
            <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </Button>
      </CardContent>
    </Card>
  )
}
