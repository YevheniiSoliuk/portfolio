import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ContactForm } from "@/components/services/contact-form"
import { getTranslations } from "@/lib/i18n/translations"
import type { Locale } from "@/lib/i18n/config"
import { locales } from "@/lib/i18n/config"
import { Mail, MapPin, Phone } from "lucide-react"

export function generateStaticParams() {
  return locales.map((locale) => ({
    locale,
  }))
}

export default async function ContactPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params
  const translations = getTranslations(locale);

  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center my-12">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">{translations.contact.title}</h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                {translations.contact.subtitle}
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mb-12">
              <div className="flex flex-col items-center p-6 rounded-lg bg-muted/30">
                <Mail className="h-8 w-8 text-primary mb-4" />
                <h3 className="font-semibold mb-2">{translations.contact.email}</h3>
                <a href="mailto:y.soliuk02@gmail.com" className="text-sm text-muted-foreground hover:text-primary">
                  y.soliuk02@gmail.com
                </a>
              </div>

              <div className="flex flex-col items-center p-6 rounded-lg bg-muted/30">
                <MapPin className="h-8 w-8 text-primary mb-4" />
                <h3 className="font-semibold mb-2">{translations.contact.location}</h3>
                <p className="text-sm text-muted-foreground">Lublin, Poland</p>
              </div>

              <div className="flex flex-col items-center p-6 rounded-lg bg-muted/30">
                <Phone className="h-8 w-8 text-primary mb-4" />
                <h3 className="font-semibold mb-2">{translations.contact.phone}</h3>
                <a href="tel:+48572771462" className="text-sm text-muted-foreground hover:text-primary">
                  +48 572 771 462
                </a>
              </div>
            </div>

            <div className="max-w-3xl mx-auto">
              <ContactForm />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
