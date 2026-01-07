"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { createProject, updateProject } from "@/app/actions/projects"
import { toast } from "sonner"

interface ProjectFormProps {
  project?: {
    id: string
    name: string
    client_id: string | null
    description: string | null
    address: string | null
    status: string
    start_date: string | null
    end_date: string | null
    budget: number | null
    actual_cost: number | null
    completion_percentage: number
    project_manager_id: string | null
    notes: string | null
  }
  clients: { id: string; name: string }[]
  employees: { id: string; full_name: string }[]
}

export function ProjectForm({ project, clients, employees }: ProjectFormProps) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: project?.name || "",
    client_id: project?.client_id || "",
    description: project?.description || "",
    address: project?.address || "",
    status: project?.status || "planning",
    start_date: project?.start_date || "",
    end_date: project?.end_date || "",
    budget: project?.budget?.toString() || "",
    actual_cost: project?.actual_cost?.toString() || "0",
    completion_percentage: project?.completion_percentage?.toString() || "0",
    project_manager_id: project?.project_manager_id || "",
    notes: project?.notes || "",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const data = {
        ...formData,
        client_id: formData.client_id || null,
        project_manager_id: formData.project_manager_id || null,
        budget: formData.budget ? Number.parseFloat(formData.budget) : null,
        actual_cost: formData.actual_cost ? Number.parseFloat(formData.actual_cost) : 0,
        completion_percentage: Number.parseInt(formData.completion_percentage) || 0,
        start_date: formData.start_date || null,
        end_date: formData.end_date || null,
      }

      if (project) {
        await updateProject(project.id, data)
        toast.success("Project updated successfully")
      } else {
        await createProject(data)
        toast.success("Project created successfully")
      }

      router.push("/dashboard/projects")
      router.refresh()
    } catch (error) {
      toast.error("Failed to save project")
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2 md:col-span-2">
          <Label htmlFor="name">Project Name *</Label>
          <Input
            id="name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="client_id">Client</Label>
          <Select value={formData.client_id} onValueChange={(value) => setFormData({ ...formData, client_id: value })}>
            <SelectTrigger>
              <SelectValue placeholder="Select client" />
            </SelectTrigger>
            <SelectContent>
              {clients.map((client) => (
                <SelectItem key={client.id} value={client.id}>
                  {client.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="project_manager_id">Project Manager</Label>
          <Select
            value={formData.project_manager_id}
            onValueChange={(value) => setFormData({ ...formData, project_manager_id: value })}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select manager" />
            </SelectTrigger>
            <SelectContent>
              {employees.map((employee) => (
                <SelectItem key={employee.id} value={employee.id}>
                  {employee.full_name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2 md:col-span-2">
          <Label htmlFor="address">Address</Label>
          <Input
            id="address"
            value={formData.address}
            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
          />
        </div>

        <div className="space-y-2 md:col-span-2">
          <Label htmlFor="description">Description</Label>
          <Textarea
            id="description"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            rows={3}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="status">Status *</Label>
          <Select value={formData.status} onValueChange={(value) => setFormData({ ...formData, status: value })}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="planning">Planning</SelectItem>
              <SelectItem value="in_progress">In Progress</SelectItem>
              <SelectItem value="on_hold">On Hold</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
              <SelectItem value="cancelled">Cancelled</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="completion_percentage">Completion %</Label>
          <Input
            id="completion_percentage"
            type="number"
            min="0"
            max="100"
            value={formData.completion_percentage}
            onChange={(e) => setFormData({ ...formData, completion_percentage: e.target.value })}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="start_date">Start Date</Label>
          <Input
            id="start_date"
            type="date"
            value={formData.start_date}
            onChange={(e) => setFormData({ ...formData, start_date: e.target.value })}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="end_date">End Date</Label>
          <Input
            id="end_date"
            type="date"
            value={formData.end_date}
            onChange={(e) => setFormData({ ...formData, end_date: e.target.value })}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="budget">Budget ($)</Label>
          <Input
            id="budget"
            type="number"
            step="0.01"
            value={formData.budget}
            onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="actual_cost">Actual Cost ($)</Label>
          <Input
            id="actual_cost"
            type="number"
            step="0.01"
            value={formData.actual_cost}
            onChange={(e) => setFormData({ ...formData, actual_cost: e.target.value })}
          />
        </div>

        <div className="space-y-2 md:col-span-2">
          <Label htmlFor="notes">Notes</Label>
          <Textarea
            id="notes"
            value={formData.notes}
            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
            rows={3}
          />
        </div>
      </div>

      <div className="flex gap-4">
        <Button type="submit" disabled={loading}>
          {loading ? "Saving..." : project ? "Update Project" : "Create Project"}
        </Button>
        <Button type="button" variant="outline" onClick={() => router.back()} disabled={loading}>
          Cancel
        </Button>
      </div>
    </form>
  )
}
