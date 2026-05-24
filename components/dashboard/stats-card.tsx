import { LucideIcon } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'

export function StatsCard({
  title,
  value,
  detail,
  icon: Icon,
}: {
  title: string
  value: string
  detail: string
  icon: LucideIcon
}) {
  return (
    <Card>
      <CardContent className="flex items-start justify-between pt-6">
        <div>
          <p className="text-sm text-white/50">{title}</p>
          <p className="mt-3 text-3xl font-black">{value}</p>
          <p className="mt-2 text-sm text-white/60">{detail}</p>
        </div>
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/15 text-primary">
          <Icon className="h-6 w-6" />
        </span>
      </CardContent>
    </Card>
  )
}
