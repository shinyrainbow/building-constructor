"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Home, Building2, Hammer, PlusCircle, Briefcase, ClipboardCheck } from "lucide-react"
import { useTranslation } from "@/lib/i18n"

const iconMap = {
  Home,
  Building2,
  Hammer,
  PlusCircle,
  Briefcase,
  ClipboardCheck,
}

const serviceKeys = [
  "newConstruction",
  "renovations",
  "kitchenBath",
  "additions",
  "commercial",
  "projectManagement",
] as const

const serviceIcons = [Building2, Hammer, Home, PlusCircle, Briefcase, ClipboardCheck]

export function Services() {
  const t = useTranslation()

  return (
    <section id="services" className="py-20 lg:py-32 bg-muted/30">
      <div className="container px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-4">{t.services.title}</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">{t.services.description}</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {serviceKeys.map((key, index) => {
            const service = t.services.items[key]
            const IconComponent = serviceIcons[index]
            return (
              <Card key={key} className="border-border hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                    <IconComponent className="h-6 w-6 text-accent" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-foreground">{service.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{service.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
