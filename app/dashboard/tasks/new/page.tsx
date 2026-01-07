import { TaskForm } from "@/components/task-form"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { mockProjects, mockEmployees } from "@/lib/mock-data"

export default async function NewTaskPage() {
  const projects = mockProjects.map((p) => ({ id: p.id, name: p.name }))
  const employees = mockEmployees.filter((e) => e.is_active).map((e) => ({ id: e.id, full_name: e.name }))

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Add New Task</h1>
        <p className="text-muted-foreground">Create a new work task</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Task Information</CardTitle>
        </CardHeader>
        <CardContent>
          <TaskForm projects={projects || []} employees={employees || []} />
        </CardContent>
      </Card>
    </div>
  )
}
