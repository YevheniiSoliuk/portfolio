"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useTranslations } from "@/lib/i18n/use-translations"
import { techStack } from "@/lib/data/personal-info"
import { Code, Database, Server, Cloud, Blocks, Wrench } from "lucide-react"

export function TechStackSection() {
  const t = useTranslations()

  const stackCategories = [
    {
      title: t.techStack.frontend,
      icon: Code,
      items: techStack.frontend,
      color: "text-blue-500",
    },
    {
      title: t.techStack.backend,
      icon: Server,
      items: techStack.backend,
      color: "text-green-500",
    },
    {
      title: t.techStack.database,
      icon: Database,
      items: techStack.database,
      color: "text-purple-500",
    },
    {
      title: t.techStack.devops,
      icon: Cloud,
      items: techStack.devops,
      color: "text-orange-500",
    },
    {
      title: t.techStack.blockchain,
      icon: Blocks,
      items: techStack.blockchain,
      color: "text-cyan-500",
    },
    {
      title: t.techStack.tools,
      icon: Wrench,
      items: techStack.tools,
      color: "text-pink-500",
    },
  ]

  return (
    <section id="tech-stack" className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">{t.techStack.title}</h2>
          <p className="text-lg text-muted-foreground mb-12 text-center">{t.techStack.subtitle}</p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {stackCategories.map((category) => {
              const Icon = category.icon
              return (
                <Card key={category.title} className="p-6">
                  <div className="flex items-center gap-3 mb-1">
                    <div className={`p-2 bg-muted rounded-lg ${category.color}`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-semibold text-lg">{category.title}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {category.items.map((item) => (
                      <Badge key={item} variant="secondary">
                        {item}
                      </Badge>
                    ))}
                  </div>
                </Card>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
