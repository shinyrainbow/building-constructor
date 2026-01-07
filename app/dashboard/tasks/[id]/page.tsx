import { TaskForm } from "@/components/task-form"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { notFound } from "next/navigation"
import { mockTasks, mockProjects, mockEmployees } from "@/lib/mock-data"

export default async function EditTaskPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params

  const task = mockTasks.find((t) => t.id === id)
  const projects = mockProjects.map((p) => ({ id: p.id, name: p.name }))
  const employees = mockEmployees.filter((e) => e.is_active).map((e) => ({ id: e.id, full_name: e.name }))

  if (!task) {
    notFound()
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Edit Task</h1>
        <p className="text-muted-foreground">Update task information</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Task Information</CardTitle>
        </CardHeader>
        <CardContent>
          <TaskForm task={task} projects={projects || []} employees={employees || []} />
        </CardContent>
      </Card>
    </div>
  )
}
