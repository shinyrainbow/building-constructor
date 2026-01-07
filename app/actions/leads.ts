"use server"

import { revalidatePath } from "next/cache"

export async function updateLead(
  id: string,
  data: {
    status: string
    notes: string
    converted_to_client_id: string | null
  },
) {
  // Mock implementation
  await new Promise((resolve) => setTimeout(resolve, 300))

  console.log("[v0] Update lead:", id, data)

  revalidatePath("/dashboard/leads")
  revalidatePath("/dashboard")
  return { success: true }
}
