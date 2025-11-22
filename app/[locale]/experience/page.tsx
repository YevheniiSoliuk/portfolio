import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ExperienceSection } from "@/components/sections/experience-section"
import { getTranslations } from "@/lib/i18n/translations"
import type { Locale } from "@/lib/i18n/config"
import { locales } from "@/lib/i18n/config"

export function generateStaticParams() {
  return locales.map((locale) => ({
    locale,
  }))
}

export default async function ExperiencePage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params
  const t = getTranslations(locale)

  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center my-12">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">{t.nav.experience}</h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                {t.experiencePage.description}
              </p>
            </div>
            <ExperienceSection />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
