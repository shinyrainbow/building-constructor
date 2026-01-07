import { LeadDetails } from "@/components/lead-details"
import { notFound } from "next/navigation"
import { mockLeads, mockClients } from "@/lib/mock-data"

export default async function LeadDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params

  const lead = mockLeads.find((l) => l.id === id)
  const clients = mockClients.map((c) => ({ id: c.id, name: c.name }))

  if (!lead) {
    notFound()
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Lead Details</h1>
        <p className="text-muted-foreground">View and manage contact inquiry</p>
      </div>

      <LeadDetails lead={lead} clients={clients || []} />
    </div>
  )
}
