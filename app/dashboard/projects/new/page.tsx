import { ProjectForm } from "@/components/project-form"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { mockClients, mockEmployees } from "@/lib/mock-data"

export default async function NewProjectPage() {
  const clients = mockClients.map((c) => ({ id: c.id, name: c.name }))
  const employees = mockEmployees.filter((e) => e.is_active).map((e) => ({ id: e.id, full_name: e.name }))

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Add New Project</h1>
        <p className="text-muted-foreground">Create a new construction project</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Project Information</CardTitle>
        </CardHeader>
        <CardContent>
          <ProjectForm clients={clients || []} employees={employees || []} />
        </CardContent>
      </Card>
    </div>
  )
}
