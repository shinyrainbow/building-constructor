"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { FolderKanban, Users, CheckSquare, MessageSquare } from "lucide-react"
import { useTranslation } from "@/lib/i18n"

interface DashboardStatsProps {
  stats: {
    totalProjects: number
    activeEmployees: number
    activeTasks: number
    newLeads: number
  }
}

export function DashboardStats({ stats }: DashboardStatsProps) {
  const t = useTranslation()

  const statCards = [
    {
      title: t.dashboard.stats.totalProjects,
      value: stats.totalProjects,
      icon: FolderKanban,
      description: t.dashboard.stats.activeProjectsDesc,
    },
    {
      title: t.dashboard.stats.totalEmployees,
      value: stats.activeEmployees,
      icon: Users,
      description: t.dashboard.stats.employeesDesc,
    },
    {
      title: t.dashboard.stats.activeTasks,
      value: stats.activeTasks,
      icon: CheckSquare,
      description: t.dashboard.stats.tasksDesc,
    },
    {
      title: t.dashboard.stats.newLeads,
      value: stats.newLeads,
      icon: MessageSquare,
      description: t.dashboard.stats.leadsDesc,
    },
  ]

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {statCards.map((stat) => {
        const Icon = stat.icon
        return (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <Icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">{stat.description}</p>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
