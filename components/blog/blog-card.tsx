"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, ArrowRight } from "lucide-react"
import Link from "next/link"
import { useParams } from "next/navigation"
import { useTranslations } from "@/lib/i18n/use-translations"
import type { BlogPost } from "@/lib/data/blog-posts"
import type { Locale } from "@/lib/i18n/config"

interface BlogCardProps {
  post: BlogPost
  readMoreText?: string
}

export function BlogCard({ post, readMoreText }: BlogCardProps) {
  const params = useParams()
  const locale = (params?.locale as Locale) || "en"
  const t = useTranslations()

  return (
    <Card className="flex flex-col h-full card-hover">
      <CardHeader>
        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-2">
          <div className="flex items-center gap-1">
            <Calendar className="h-4 w-4" />
            <p>{new Date(post.date).toDateString()}</p>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            <span>{post.readTime} {t.blog.minRead}</span>
          </div>
        </div>
        <CardTitle className="text-balance">{post.title[locale]}</CardTitle>
        <CardDescription className="text-pretty">{post.excerpt[locale]}</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col justify-end">
        <div className="flex flex-wrap gap-2 mb-4">
          {post.tags.map((tag) => (
            <Badge key={tag} variant="secondary">
              {tag}
            </Badge>
          ))}
        </div>
        <Button variant="outline" className="w-full bg-transparent group" asChild>
          <Link href={`/${locale}/blog/${post.id}`}>
            {readMoreText || t.articles.readMore}
            <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </Button>
      </CardContent>
    </Card>
  )
}
