import { LeadList } from "@/components/lead-list"
import { mockLeads } from "@/lib/mock-data"

export default async function LeadsPage() {
  const leads = mockLeads

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Contact Leads</h1>
        <p className="text-muted-foreground">Manage inquiries from your website</p>
      </div>

      <LeadList leads={leads || []} />
    </div>
  )
}
