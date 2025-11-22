"use client"

import { Card, CardContent } from "@/components/ui/card"
import { useTranslations } from "@/lib/i18n/use-translations"
import Image from "next/image"
import { Quote } from "lucide-react"

// Sample testimonials - will be replaced with real data
const testimonials = [
  {
    id: 1,
    name: "John Smith",
    role: "CTO at TechCorp",
    content:
      "Yevhenii is an exceptional developer who consistently delivers high-quality work. His expertise in React and Node.js helped us build a scalable platform.",
    avatar: "/professional-male-avatar.png",
  },
  {
    id: 2,
    name: "Maria Garcia",
    role: "Product Manager at StartupXYZ",
    content:
      "Working with Yevhenii was a pleasure. He understood our requirements quickly and implemented features that exceeded our expectations.",
    avatar: "/professional-female-avatar.png",
  },
  {
    id: 3,
    name: "Alex Johnson",
    role: "Lead Developer at WebSolutions",
    content:
      "His knowledge of Web3 technologies and blockchain integration is impressive. Yevhenii helped us successfully launch our DeFi platform.",
    avatar: "/professional-avatar.png",
  },
]

export function TestimonialsSection() {
  const t = useTranslations()

  return (
    <section id="testimonials" className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">{t.testimonials.title}</h2>
          <p className="text-lg text-muted-foreground mb-12 text-center">{t.testimonials.subtitle}</p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.id} className="relative">
                <CardContent className="pt-6">
                  <Quote className="h-8 w-8 text-primary/20 mb-4" />
                  <p className="text-muted-foreground mb-6 text-pretty">{testimonial.content}</p>
                  <div className="flex items-center gap-3">
                    <div className="relative w-12 h-12 rounded-full overflow-hidden">
                      <Image
                        src={testimonial.avatar || "/placeholder.svg"}
                        alt={testimonial.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <p className="font-semibold">{testimonial.name}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
