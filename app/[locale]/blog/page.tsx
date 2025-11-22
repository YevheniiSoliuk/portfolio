"use client"

import { useState, useMemo } from "react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { BlogCard } from "@/components/blog/blog-card"
import { blogPosts } from "@/lib/data/blog-posts"
import { useTranslations } from "@/lib/i18n/use-translations"
import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"

export default function BlogPage() {
  const t = useTranslations()
  const [searchQuery, setSearchQuery] = useState("")

  const filteredPosts = useMemo(() => {
    if (!searchQuery.trim()) return blogPosts

    const query = searchQuery.toLowerCase()
    return blogPosts.filter((post) => {
      const searchableText = [
        post.title.en,
        post.title.pl,
        post.title.ua,
        post.excerpt.en,
        post.excerpt.pl,
        post.excerpt.ua,
        ...post.tags,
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
              <h1 className="text-4xl md:text-5xl font-bold mb-4">{t.nav.blog}</h1>
              <p className="text-lg text-muted-foreground mb-8">{t.blog.description}</p>

              <div className="max-w-md mx-auto relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
                <Input
                  type="search"
                  placeholder={t.blog.searchPlaceholder}
                  className="pl-10"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>

            {filteredPosts.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground">{`${t.blog.noResults} '${searchQuery}'`}</p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredPosts.map((post) => (
                  <BlogCard key={post.id} post={post} readMoreText={t.articles.readMore} />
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
