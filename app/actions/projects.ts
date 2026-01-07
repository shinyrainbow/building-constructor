"use server"

import { revalidatePath } from "next/cache"

export async function createProject(data: {
  name: string
  client_id: string | null
  description: string
  address: string
  status: string
  start_date: string | null
  end_date: string | null
  budget: number | null
  actual_cost: number
  completion_percentage: number
  project_manager_id: string | null
  notes: string
}) {
  // Mock implementation
  await new Promise((resolve) => setTimeout(resolve, 300))

  console.log("[v0] Create project:", data)

  revalidatePath("/dashboard/projects")
  revalidatePath("/dashboard")
  return { success: true }
}

export async function updateProject(
  id: string,
  data: {
    name: string
    client_id: string | null
    description: string
    address: string
    status: string
    start_date: string | null
    end_date: string | null
    budget: number | null
    actual_cost: number
    completion_percentage: number
    project_manager_id: string | null
    notes: string
  },
) {
  // Mock implementation
  await new Promise((resolve) => setTimeout(resolve, 300))

  console.log("[v0] Update project:", id, data)

  revalidatePath("/dashboard/projects")
  revalidatePath("/dashboard")
  return { success: true }
}

export async function deleteProject(id: string) {
  // Mock implementation
  await new Promise((resolve) => setTimeout(resolve, 300))

  console.log("[v0] Delete project:", id)

  revalidatePath("/dashboard/projects")
  revalidatePath("/dashboard")
  return { success: true }
}
