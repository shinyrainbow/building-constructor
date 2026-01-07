import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { formatDistanceToNow } from "date-fns"
import { mockLeads } from "@/lib/mock-data"

export async function RecentActivity() {
  const leads = mockLeads.slice(0, 5)

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Leads</CardTitle>
      </CardHeader>
      <CardContent>
        {!leads || leads.length === 0 ? (
          <p className="text-sm text-muted-foreground">No recent leads.</p>
        ) : (
          <div className="space-y-4">
            {leads.map((lead) => (
              <div key={lead.id} className="border-b pb-3 last:border-0">
                <div className="flex items-center justify-between mb-1">
                  <p className="font-medium">{lead.name}</p>
                  <span className="text-xs text-muted-foreground">
                    {formatDistanceToNow(new Date(lead.created_at), { addSuffix: true })}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">{lead.email}</p>
                <p className="text-sm mt-1 line-clamp-2">{lead.message}</p>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
