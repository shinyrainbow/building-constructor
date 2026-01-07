"use client"

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { format } from "date-fns"

interface TimeEntry {
  id: string
  date: string
  hours: number
  description: string | null
  employee: { full_name: string } | null
  project: { name: string } | null
  task: { title: string } | null
}

export function TimeTrackingList({ timeEntries }: { timeEntries: TimeEntry[] }) {
  const totalHours = timeEntries.reduce((sum, entry) => sum + Number(entry.hours), 0)

  return (
    <div className="space-y-4">
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Date</TableHead>
              <TableHead>Employee</TableHead>
              <TableHead>Project</TableHead>
              <TableHead>Task</TableHead>
              <TableHead>Hours</TableHead>
              <TableHead>Description</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {timeEntries.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center text-muted-foreground">
                  No time entries found
                </TableCell>
              </TableRow>
            ) : (
              timeEntries.map((entry) => (
                <TableRow key={entry.id}>
                  <TableCell>{format(new Date(entry.date), "MMM d, yyyy")}</TableCell>
                  <TableCell>{entry.employee?.full_name || "-"}</TableCell>
                  <TableCell>{entry.project?.name || "-"}</TableCell>
                  <TableCell>{entry.task?.title || "-"}</TableCell>
                  <TableCell className="font-medium">{entry.hours}h</TableCell>
                  <TableCell className="max-w-xs truncate">{entry.description || "-"}</TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <div className="flex justify-end">
        <div className="rounded-lg bg-muted px-4 py-2">
          <span className="text-sm font-medium">Total Hours: </span>
          <span className="text-lg font-bold">{totalHours.toFixed(1)}h</span>
        </div>
      </div>
    </div>
  )
}
