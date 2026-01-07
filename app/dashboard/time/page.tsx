import { TimeTrackingList } from "@/components/time-tracking-list"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import Link from "next/link"
import { mockTimeEntries } from "@/lib/mock-data"

export default async function TimeTrackingPage() {
  const timeEntries = mockTimeEntries

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Time Tracking</h1>
          <p className="text-muted-foreground">Track employee hours and project time</p>
        </div>
        <Link href="/dashboard/time/new">
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Add Time Entry
          </Button>
        </Link>
      </div>

      <TimeTrackingList timeEntries={timeEntries || []} />
    </div>
  )
}
