"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Building2 } from "lucide-react"
import { useTranslation } from "@/lib/i18n"
import { LanguageSwitcher } from "@/components/language-switcher"

export function LoginForm() {
  const router = useRouter()
  const t = useTranslation()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    console.log("[v0] Login attempt:", { email, password: password ? "***" : "empty" })

    if (email === "admin@company.com" && password === "admin123") {
      console.log("[v0] Login successful, setting cookie and redirecting")
      // Set authentication cookie
      document.cookie = "mock_auth=true; path=/; max-age=86400"

      // Verify cookie was set
      console.log("[v0] Cookie set, current cookies:", document.cookie)

      setTimeout(() => {
        router.push("/dashboard")
        router.refresh()
      }, 100)
    } else {
      console.log("[v0] Login failed - invalid credentials")
      setError("Invalid email or password")
      setLoading(false)
    }
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader className="space-y-1">
        <div className="flex items-center gap-2 justify-center mb-2">
          <Building2 className="h-8 w-8 text-primary" />
          <CardTitle className="text-2xl font-bold">{t.dashboard.header.title}</CardTitle>
        </div>
        <CardDescription>{t.login.subtitle}</CardDescription>
        <div className="flex justify-center pt-2">
          <LanguageSwitcher />
        </div>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleLogin} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">{t.login.email}</Label>
            <Input
              id="email"
              type="email"
              placeholder="admin@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={loading}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">{t.login.password}</Label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              disabled={loading}
            />
          </div>
          {error && <div className="text-sm text-red-500 bg-red-50 border border-red-200 rounded-md p-3">{error}</div>}
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? t.login.signingIn : t.login.signIn}
          </Button>
        </form>
        <div className="mt-4 text-center text-sm text-muted-foreground">
          <p className="font-semibold">Demo Login Credentials:</p>
          <p>Email: admin@company.com</p>
          <p>Password: admin123</p>
        </div>
      </CardContent>
    </Card>
  )
}
