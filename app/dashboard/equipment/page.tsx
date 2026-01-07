import { EquipmentList } from "@/components/equipment-list"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import Link from "next/link"
import { mockEquipment } from "@/lib/mock-data"

export default async function EquipmentPage() {
  const equipment = mockEquipment

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Equipment</h1>
          <p className="text-muted-foreground">Track tools, vehicles, and materials</p>
        </div>
        <Link href="/dashboard/equipment/new">
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Add Equipment
          </Button>
        </Link>
      </div>

      <EquipmentList equipment={equipment || []} />
    </div>
  )
}
