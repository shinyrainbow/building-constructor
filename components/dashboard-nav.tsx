"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import {
  LayoutDashboard,
  Users,
  FolderKanban,
  CheckSquare,
  MessageSquare,
  UserCheck,
  Wrench,
  Clock,
  Menu,
} from "lucide-react"
import { useTranslation } from "@/lib/i18n"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"

export function DashboardNav() {
  const pathname = usePathname()
  const t = useTranslation()
  const [open, setOpen] = useState(false)

  const navigation = [
    { name: t.dashboard.nav.overview, href: "/dashboard", icon: LayoutDashboard },
    { name: t.dashboard.nav.projects, href: "/dashboard/projects", icon: FolderKanban },
    { name: t.dashboard.nav.tasks, href: "/dashboard/tasks", icon: CheckSquare },
    { name: t.dashboard.nav.employees, href: "/dashboard/employees", icon: Users },
    { name: t.dashboard.nav.clients, href: "/dashboard/clients", icon: UserCheck },
    { name: t.dashboard.nav.leads, href: "/dashboard/leads", icon: MessageSquare },
    { name: t.dashboard.nav.timeTracking, href: "/dashboard/time", icon: Clock },
    { name: t.dashboard.nav.equipment, href: "/dashboard/equipment", icon: Wrench },
  ]

  const NavLinks = () => (
    <>
      {navigation.map((item) => {
        const Icon = item.icon
        const isActive = pathname === item.href
        return (
          <Link
            key={item.name}
            href={item.href}
            onClick={() => {
              console.log("[v0] Navigation clicked:", item.href)
              setOpen(false)
            }}
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
              isActive
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
            )}
          >
            <Icon className="h-5 w-5" />
            {item.name}
          </Link>
        )
      })}
    </>
  )

  return (
    <>
      {/* Mobile Menu Button */}
      <div className="lg:hidden fixed bottom-4 right-4 z-50">
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button size="icon" className="h-14 w-14 rounded-full shadow-lg">
              <Menu className="h-6 w-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-64 p-4">
            <nav className="space-y-1 mt-8">
              <NavLinks />
            </nav>
          </SheetContent>
        </Sheet>
      </div>

      {/* Desktop Sidebar - Always visible on large screens */}
      <aside className="hidden lg:block w-64 border-r bg-background">
        <nav className="space-y-1 p-4 sticky top-16">
          <NavLinks />
        </nav>
      </aside>
    </>
  )
}
