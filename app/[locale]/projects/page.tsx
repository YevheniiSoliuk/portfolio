"use client"

import { useState, useMemo } from "react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ProjectCard } from "@/components/projects/project-card"
import { projectsData } from "@/lib/data/projects-data"
import { useTranslations } from "@/lib/i18n/use-translations"
import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"

export default function ProjectsPage() {
  const t = useTranslations()
  const [searchQuery, setSearchQuery] = useState("")

  const filteredProjects = useMemo(() => {
    if (!searchQuery.trim()) return projectsData

    const query = searchQuery.toLowerCase()
    return projectsData.filter((project) => {
      const searchableText = [
        project.name,
        project.description.en,
        project.description.pl,
        project.description.ua,
        ...project.tags,
        ...project.technologies,
        project.company,
        project.role,
      ].join(" ").toLowerCase()

      return searchableText.includes(query)
    })
  }, [searchQuery])

  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center my-12">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">{t.projects.title}</h1>
              <p className="text-lg text-muted-foreground mb-8">{t.projectsPage.description}</p>

              <div className="max-w-md mx-auto relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
                <Input
                  type="search"
                  placeholder={t.projectsPage.searchPlaceholder}
                  className="pl-10"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>

            {filteredProjects.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground">{`${t.projectsPage.noResults} '${searchQuery}'`}</p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProjects.map((project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    viewProjectText={t.projects.viewProject}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
