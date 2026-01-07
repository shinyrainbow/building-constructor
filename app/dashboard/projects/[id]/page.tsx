import { ProjectForm } from "@/components/project-form"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { notFound } from "next/navigation"
import { mockProjects, mockClients, mockEmployees } from "@/lib/mock-data"

export default async function EditProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params

  const project = mockProjects.find((p) => p.id === id)
  const clients = mockClients.map((c) => ({ id: c.id, name: c.name }))
  const employees = mockEmployees.filter((e) => e.is_active).map((e) => ({ id: e.id, full_name: e.name }))

  if (!project) {
    notFound()
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Edit Project</h1>
        <p className="text-muted-foreground">Update project information</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Project Information</CardTitle>
        </CardHeader>
        <CardContent>
          <ProjectForm project={project} clients={clients || []} employees={employees || []} />
        </CardContent>
      </Card>
    </div>
  )
}
