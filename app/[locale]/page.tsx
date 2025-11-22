import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/sections/hero-section"
import { AboutSection } from "@/components/sections/about-section"
import { ProjectsSection } from "@/components/sections/projects-section"
import { TechStackSection } from "@/components/sections/tech-stack-section"
import { ArticlesSection } from "@/components/sections/articles-section"
import { TestimonialsSection } from "@/components/sections/testimonials-section"
import { Footer } from "@/components/footer"

export default async function HomePage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <TechStackSection />
        <ArticlesSection />
        <TestimonialsSection />
      </main>
      <Footer />
    </div>
  )
}
