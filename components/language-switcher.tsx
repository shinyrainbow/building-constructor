"use client"

import { Button } from "@/components/ui/button"
import { useLanguage } from "@/lib/i18n"
import { Languages } from "lucide-react"

export function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage()

  const toggleLanguage = () => {
    setLanguage(language === "en" ? "th" : "en")
  }

  return (
    <Button variant="ghost" size="sm" onClick={toggleLanguage} className="gap-2" aria-label="Switch language">
      <Languages className="h-4 w-4" />
      <span className="text-sm font-medium">{language === "en" ? "TH" : "EN"}</span>
    </Button>
  )
}
