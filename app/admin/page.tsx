import { BadgeDollarSign, BotMessageSquare, Users } from 'lucide-react'
import { StatsCard } from '@/components/dashboard/stats-card'
import { createClient } from '@/lib/supabase/server'

export default async function AdminPage() {
  const supabase = await createClient()
  const [{ count: leadsCount }, { count: clientsCount }] = await Promise.all([
    supabase.from('leads').select('*', { count: 'exact', head: true }),
    supabase.from('profiles').select('*', { count: 'exact', head: true }).eq('role', 'client'),
  ])

  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">Admin</p>
        <h1 className="mt-3 text-4xl font-black">Nexora command center</h1>
      </div>
      <div className="grid gap-5 md:grid-cols-3">
        <StatsCard title="Leads" value={String(leadsCount ?? 0)} detail="Captured by Aria" icon={BotMessageSquare} />
        <StatsCard title="Clients" value={String(clientsCount ?? 0)} detail="Portal accounts" icon={Users} />
        <StatsCard title="MRR pipeline" value="$0" detail="Connect Stripe for live data" icon={BadgeDollarSign} />
      </div>
    </div>
  )
}
