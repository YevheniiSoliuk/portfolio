"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Send } from "lucide-react"
import { useTranslations } from "@/lib/i18n/use-translations"
import { useTheme } from "next-themes"

export function ContactForm() {
  const t = useTranslations();
  const { theme } = useTheme()

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [selectedService, setSelectedService] = useState('')

  const services = [
    {
      label: t.services.webDevelopment,
      value: "web-development",
    },
    {
      label: t.services.web3Development,
      value: "web3-development",
    },
    {
      label: t.services.technicalConsulting,
      value: "consulting",
    },
    {
      label: t.services.maintenanceAndSupport,
      value: "maintenance",
    },
    {
      label: t.services.performanceOptimization,
      value: "optimization",
    },
  ]

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setIsSubmitting(false)
    alert(t.contactFormMessages.successMessage)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t.contact.title}</CardTitle>
        <CardDescription>{t.contact.description}</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">{t.contact.name}</Label>
              <Input id="name" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">{t.contact.email}</Label>
              <Input id="email" type="email" required />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="service">{t.contact.service}</Label>
            <Select required value={selectedService} onValueChange={setSelectedService}>
              <SelectTrigger className="w-full hover:cursor-pointer">
                <SelectValue placeholder={t.contact.selectService} />
              </SelectTrigger>
              <SelectContent className={`bg-white ${theme === "dark" && 'dark:bg-gray-900'}`}>
                {services.map(service => (
                  <SelectItem
                    key={service.value}
                    value={service.value}
                    className={
                      selectedService === service.value
                        ? "text-indigo-600 dark:text-indigo-400 hover:text-indigo-600 hover:dark:text-indigo-400"
                        : "hover:text-indigo-600 hover:dark:text-indigo-400 hover:cursor-pointer"
                    }
                  >{service.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="message">{t.contact.message}</Label>
            <Textarea id="message" className="min-h-[150px]" rows={6} placeholder={t.contact.messagePlaceholder} required />
          </div>
          <Button
            type="submit"
            className={`w-full text-white bg-gray-900 hover:bg-indigo-600 cursor-pointer ${theme === "dark" && 'dark:bg-white dark:text-gray-900 hover:dark:bg-indigo-400 hover:dark:text-white'}`}
            disabled={isSubmitting}
          >
            {isSubmitting ? t.contact.submitting : t.contact.submit}
            <Send className="ml-2 h-4 w-4" />
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
