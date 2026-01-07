"use client"

import { siteConfig } from "@/lib/site-config"
import { useTranslation } from "@/lib/i18n"

export function Footer() {
  const t = useTranslation()

  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="container px-4 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold mb-4">{siteConfig.company.name}</h3>
            <p className="text-primary-foreground/80 leading-relaxed">{t.footer.description}</p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">{t.footer.services}</h4>
            <ul className="space-y-2 text-primary-foreground/80">
              <li>
                <a href="#services" className="hover:text-primary-foreground transition-colors">
                  {t.services.items.newConstruction.title}
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-primary-foreground transition-colors">
                  {t.services.items.renovations.title}
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-primary-foreground transition-colors">
                  {t.services.items.kitchenBath.title}
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-primary-foreground transition-colors">
                  {t.services.items.commercial.title}
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">{t.footer.quickLinks}</h4>
            <ul className="space-y-2 text-primary-foreground/80">
              <li>
                <a href="#about" className="hover:text-primary-foreground transition-colors">
                  {t.nav.about}
                </a>
              </li>
              <li>
                <a href="#projects" className="hover:text-primary-foreground transition-colors">
                  {t.nav.projects}
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-primary-foreground transition-colors">
                  {t.nav.services}
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-primary-foreground transition-colors">
                  {t.nav.contact}
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">{t.contact.info.phone}</h4>
            <ul className="space-y-2 text-primary-foreground/80">
              <li>
                <a href={`tel:${siteConfig.company.phone}`} className="hover:text-primary-foreground transition-colors">
                  {siteConfig.company.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.company.email}`}
                  className="hover:text-primary-foreground transition-colors"
                >
                  {siteConfig.company.email}
                </a>
              </li>
              <li>{siteConfig.company.address.street}</li>
              <li>
                {siteConfig.company.address.city}, {siteConfig.company.address.state} {siteConfig.company.address.zip}
              </li>
            </ul>
            <div className="mt-4">
              <h5 className="font-semibold mb-2 text-primary-foreground">{t.contact.info.hours}</h5>
              <p className="text-sm text-primary-foreground/80">{siteConfig.business.hours.weekdays}</p>
              <p className="text-sm text-primary-foreground/80">{siteConfig.business.hours.saturday}</p>
              <p className="text-sm text-primary-foreground/80">{siteConfig.business.hours.sunday}</p>
            </div>
          </div>
        </div>
        <div className="pt-8 border-t border-primary-foreground/20 text-center text-primary-foreground/60">
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.company.name}. {t.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  )
}
