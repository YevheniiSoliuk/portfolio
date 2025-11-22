import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ServiceCard } from "@/components/services/service-card"
import { ContactForm } from "@/components/services/contact-form"
import { servicesData } from "@/lib/data/services-data"
import { getTranslations } from "@/lib/i18n/translations"
import type { Locale } from "@/lib/i18n/config"
import { CheckCircle2 } from "lucide-react"

export default async function ServicesPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params
  const t = getTranslations(locale)

  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center my-12">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">{t.services.title}</h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                {t.servicesPage.description}
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
              {servicesData.map((service) => (
                <ServiceCard
                  key={service.id}
                  service={service}
                  locale={locale}
                  learnMoreText={t.services.getStarted}
                />
              ))}
            </div>

            <div className="mb-20">
              <h2 className="text-3xl font-bold mb-8 text-center">{t.servicesPage.whyWorkWithMe}</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {t.servicesPage.reasons.map((reason, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-4 rounded-lg bg-muted/30">
                    <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <p className="text-sm">{reason}</p>
                  </div>
                ))}
              </div>
            </div>

            <div id="contact" className="max-w-3xl mx-auto">
              <ContactForm />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
