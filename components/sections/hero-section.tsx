"use client"

import { Button } from "@/components/ui/button"
import { motion } from "framer-motion";
import { useTranslations } from "@/lib/i18n/use-translations"
import { Github, Linkedin, Mail } from "lucide-react"
import { useParams } from "next/navigation"
import type { Locale } from "@/lib/i18n/config"
import Link from "next/link"
import Image from "next/image"
import { personalInfo } from "@/lib/data/personal-info";

export function HeroSection() {
  const t = useTranslations()
  const params = useParams()
  const locale = (params?.locale as Locale) || "en"

  return (
    <section className="min-h-screen flex items-center justify-center relative">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Portrait Image */}
            <div
              className="flex justify-center md:justify-end animate-fade-in"
              style={{ animationDelay: "0.1s", opacity: 0, animationFillMode: "forwards" }}
            >
              <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96">
                <Image
                  src="/portrait.jpg"
                  alt="Yevhenii Soliuk"
                  fill
                  className="rounded-full object-cover shadow-2xl ring-4 ring-primary/10"
                  priority
                />
              </div>
            </div>

            {/* Text Content */}
            <div className="space-y-6 text-center md:text-left">
              <p
                className="text-lg text-muted-foreground animate-fade-in"
                style={{ animationDelay: "0.2s", opacity: 0, animationFillMode: "forwards" }}
              >
                {t.hero.greeting}
              </p>
              <h1
                className="text-5xl md:text-7xl font-bold animate-fade-in-up"
                style={{ animationDelay: "0.3s", opacity: 0, animationFillMode: "forwards" }}
              >
                {personalInfo.name}
              </h1>
              <h2
                className="text-2xl md:text-3xl text-muted-foreground animate-fade-in-up"
                style={{ animationDelay: "0.4s", opacity: 0, animationFillMode: "forwards" }}
              >
                {t.hero.title}
              </h2>
              <p
                className="text-lg text-muted-foreground animate-fade-in"
                style={{ animationDelay: "0.5s", opacity: 0, animationFillMode: "forwards" }}
              >
                {t.hero.description}
              </p>

              <div
                className="flex flex-wrap items-center justify-center md:justify-start gap-4 pt-4 animate-fade-in"
                style={{ animationDelay: "0.6s", opacity: 0, animationFillMode: "forwards" }}
              >
                <Button size="lg" asChild>
                  <Link href={`/${locale}#projects`}>{t.hero.cta}</Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href={`/${locale}#contact`}>{t.hero.contact}</Link>
                </Button>
              </div>

              <div
                className="flex items-center justify-center md:justify-start gap-4 pt-6 animate-fade-in"
                style={{ animationDelay: "0.7s", opacity: 0, animationFillMode: "forwards" }}
              >
                <Button variant="ghost" size="icon" asChild className="hover:scale-110 transition-transform">
                  <a href={personalInfo.github} target="_blank" rel="noopener noreferrer">
                    <Github className="h-5 w-5" />
                  </a>
                </Button>
                <Button variant="ghost" size="icon" asChild className="hover:scale-110 transition-transform">
                  <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer">
                    <Linkedin className="h-5 w-5" />
                  </a>
                </Button>
                <Button variant="ghost" size="icon" asChild className="hover:scale-110 transition-transform">
                  <a href={`mailto:${personalInfo.email}`}>
                    <Mail className="h-5 w-5" />
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2">
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-6 h-10 border-2 border-gray-400 dark:border-gray-600 rounded-full flex items-start justify-center p-2"
        >
          <motion.div className="w-1.5 h-1.5 bg-gray-400 dark:bg-gray-600 rounded-full" />
        </motion.div>
      </div>
    </section>
  )
}
