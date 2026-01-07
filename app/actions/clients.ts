"use server"

import { revalidatePath } from "next/cache"

export async function createClient(data: {
  name: string
  email: string
  phone: string
  address: string
  company: string
  notes: string
}) {
  // Mock implementation
  await new Promise((resolve) => setTimeout(resolve, 300))

  console.log("[v0] Create client:", data)

  revalidatePath("/dashboard/clients")
  return { success: true }
}

export async function updateClient(
  id: string,
  data: {
    name: string
    email: string
    phone: string
    address: string
    company: string
    notes: string
  },
) {
  // Mock implementation
  await new Promise((resolve) => setTimeout(resolve, 300))

  console.log("[v0] Update client:", id, data)

  revalidatePath("/dashboard/clients")
  return { success: true }
}

export async function deleteClient(id: string) {
  // Mock implementation
  await new Promise((resolve) => setTimeout(resolve, 300))

  console.log("[v0] Delete client:", id)

  revalidatePath("/dashboard/clients")
  return { success: true }
}
