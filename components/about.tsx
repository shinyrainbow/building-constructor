"use client"

import { CheckCircle2 } from "lucide-react"
import { siteConfig } from "@/lib/site-config"
import { useTranslation } from "@/lib/i18n"

export function About() {
  const t = useTranslation()

  return (
    <section id="about" className="py-20 lg:py-32">
      <div className="container px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-6">{t.about.title}</h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">{t.about.description}</p>
            <div className="space-y-6 mb-8">
              <div className="flex items-center gap-3 text-2xl font-bold text-primary">
                <div className="text-4xl">{siteConfig.business.projectsCompleted}+</div>
                <span className="text-lg text-muted-foreground">{t.about.projectsCompleted}</span>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-4 text-foreground">{t.about.whyChooseUs}</h3>
              <div className="grid sm:grid-cols-2 gap-4">
                {Object.values(t.about.reasons).map((reason, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium text-foreground">{reason.title}</p>
                      <p className="text-sm text-muted-foreground">{reason.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="relative">
            <img
              src="/professional-construction-team-on-building-site.jpg"
              alt="Our team"
              className="rounded-lg shadow-2xl w-full"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
