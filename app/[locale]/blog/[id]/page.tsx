import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { MarkdownContent } from "@/components/blog/markdown-content"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { getBlogPost, blogPosts } from "@/lib/data/blog-posts"
import { getTranslations } from "@/lib/i18n/translations"
import type { Locale } from "@/lib/i18n/config"
import { Calendar, Clock, ArrowLeft } from "lucide-react"
import Link from "next/link"
import { notFound } from "next/navigation"

export async function generateStaticParams() {
  const params: { locale: Locale; id: string }[] = []
  const locales: Locale[] = ["en", "pl", "ua"]

  locales.forEach((locale) => {
    blogPosts.forEach((post) => {
      params.push({ locale, id: post.id })
    })
  })

  return params
}

export default async function BlogPostPage({ params }: { params: Promise<{ locale: Locale; id: string }> }) {
  const { locale, id } = await params
  const post = getBlogPost(id)
  const t = getTranslations(locale)

  if (!post) {
    notFound()
  }

  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="py-20">
        <article className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Button variant="ghost" asChild className="mb-8">
              <Link href={`/${locale}/blog`}>
                <ArrowLeft className="mr-2 h-4 w-4" />
                {t.blog.backToBlog}
              </Link>
            </Button>

            <header className="mb-8">
              <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                <div className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  <time>{new Date(post.date).toLocaleDateString()}</time>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  <span>{post.readTime} {t.blog.minRead}</span>
                </div>
              </div>

              <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance">{post.title[locale]}</h1>

              <p className="text-xl text-muted-foreground mb-6 text-pretty">{post.excerpt[locale]}</p>

              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <Badge key={tag} variant="secondary">
                    {tag}
                  </Badge>
                ))}
              </div>
            </header>

            <div className="prose prose-lg dark:prose-invert max-w-none">
              <MarkdownContent content={post.content[locale]} />
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  )
}
