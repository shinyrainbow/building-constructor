"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { updateLead } from "@/app/actions/leads"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { format } from "date-fns"
import { Mail, Phone, Calendar, MessageSquare } from "lucide-react"

interface LeadDetailsProps {
  lead: {
    id: string
    name: string
    email: string
    phone: string | null
    message: string
    service_type: string | null
    status: string
    notes: string | null
    created_at: string
    converted_to_client_id: string | null
    converted_client: { name: string } | null
  }
  clients: { id: string; name: string }[]
}

export function LeadDetails({ lead, clients }: LeadDetailsProps) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [status, setStatus] = useState(lead.status)
  const [notes, setNotes] = useState(lead.notes || "")
  const [convertedTo, setConvertedTo] = useState(lead.converted_to_client_id || "")

  const handleUpdate = async () => {
    setLoading(true)
    try {
      await updateLead(lead.id, {
        status,
        notes,
        converted_to_client_id: convertedTo || null,
      })
      toast.success("Lead updated successfully")
      router.refresh()
    } catch (error) {
      toast.error("Failed to update lead")
    } finally {
      setLoading(false)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "new":
        return "bg-blue-500"
      case "contacted":
        return "bg-yellow-500"
      case "converted":
        return "bg-green-500"
      case "closed":
        return "bg-gray-500"
      default:
        return "bg-gray-500"
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="lg:col-span-2 space-y-6">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>{lead.name}</CardTitle>
                <CardDescription>Contact inquiry details</CardDescription>
              </div>
              <Badge variant="secondary" className={`text-white ${getStatusColor(lead.status)}`}>
                {lead.status}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">Email</p>
                  <a href={`mailto:${lead.email}`} className="text-sm text-primary hover:underline">
                    {lead.email}
                  </a>
                </div>
              </div>

              {lead.phone && (
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium">Phone</p>
                    <a href={`tel:${lead.phone}`} className="text-sm text-primary hover:underline">
                      {lead.phone}
                    </a>
                  </div>
                </div>
              )}

              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">Received</p>
                  <p className="text-sm text-muted-foreground">{format(new Date(lead.created_at), "PPP")}</p>
                </div>
              </div>

              {lead.service_type && (
                <div className="flex items-center gap-2">
                  <MessageSquare className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium">Service Type</p>
                    <p className="text-sm text-muted-foreground capitalize">{lead.service_type}</p>
                  </div>
                </div>
              )}
            </div>

            <div>
              <p className="text-sm font-medium mb-2">Message</p>
              <div className="rounded-lg bg-muted p-4">
                <p className="text-sm whitespace-pre-wrap">{lead.message}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Internal Notes</CardTitle>
            <CardDescription>Add notes about this lead</CardDescription>
          </CardHeader>
          <CardContent>
            <Textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Add notes about conversations, follow-ups, etc..."
              rows={5}
            />
          </CardContent>
        </Card>
      </div>

      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Lead Status</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Status</Label>
              <Select value={status} onValueChange={setStatus}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="new">New</SelectItem>
                  <SelectItem value="contacted">Contacted</SelectItem>
                  <SelectItem value="converted">Converted</SelectItem>
                  <SelectItem value="closed">Closed</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {status === "converted" && (
              <div className="space-y-2">
                <Label>Convert to Client</Label>
                <Select value={convertedTo} onValueChange={setConvertedTo}>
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
            )}

            <Button onClick={handleUpdate} disabled={loading} className="w-full">
              {loading ? "Saving..." : "Save Changes"}
            </Button>

            <Button variant="outline" onClick={() => router.back()} className="w-full">
              Back to Leads
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
