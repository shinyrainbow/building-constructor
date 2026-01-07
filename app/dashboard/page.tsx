import { DashboardStats } from "@/components/dashboard-stats"
import { RecentActivity } from "@/components/recent-activity"
import { ProjectOverview } from "@/components/project-overview"
import { mockProjects, mockEmployees, mockTasks, mockLeads } from "@/lib/mock-data"

export default async function DashboardPage() {
  const stats = {
    totalProjects: mockProjects.length,
    activeEmployees: mockEmployees.filter((e) => e.is_active).length,
    activeTasks: mockTasks.filter((t) => t.status === "in_progress").length,
    newLeads: mockLeads.filter((l) => l.status === "new").length,
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">Welcome back! Here's what's happening with your business.</p>
      </div>

      <DashboardStats stats={stats} />

      <div className="grid gap-6 lg:grid-cols-2">
        <ProjectOverview />
        <RecentActivity />
      </div>
    </div>
  )
}
