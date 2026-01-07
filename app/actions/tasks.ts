"use server"

import { revalidatePath } from "next/cache"

export async function createTask(data: {
  project_id: string
  title: string
  description: string
  assigned_to: string | null
  status: string
  priority: string
  due_date: string | null
  estimated_hours: number | null
  actual_hours: number | null
}) {
  // Mock implementation
  await new Promise((resolve) => setTimeout(resolve, 300))

  console.log("[v0] Create task:", data)

  revalidatePath("/dashboard/tasks")
  revalidatePath("/dashboard")
  return { success: true }
}

export async function updateTask(
  id: string,
  data: {
    project_id: string
    title: string
    description: string
    assigned_to: string | null
    status: string
    priority: string
    due_date: string | null
    estimated_hours: number | null
    actual_hours: number | null
  },
) {
  // Mock implementation
  await new Promise((resolve) => setTimeout(resolve, 300))

  console.log("[v0] Update task:", id, data)

  revalidatePath("/dashboard/tasks")
  revalidatePath("/dashboard")
  return { success: true }
}

export async function deleteTask(id: string) {
  // Mock implementation
  await new Promise((resolve) => setTimeout(resolve, 300))

  console.log("[v0] Delete task:", id)

  revalidatePath("/dashboard/tasks")
  revalidatePath("/dashboard")
  return { success: true }
}
