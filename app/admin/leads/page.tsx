import { LeadsTable } from '@/components/admin/leads-table'
import { createClient } from '@/lib/supabase/server'
import { Lead } from '@/types'

export default async function AdminLeadsPage() {
  const supabase = await createClient()
  const { data: leads } = await supabase
    .from('leads')
    .select('*')
    .order('created_at', { ascending: false })
    .returns<Lead[]>()

  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">Pipeline</p>
        <h1 className="mt-3 text-4xl font-black">Leads</h1>
      </div>
      <LeadsTable leads={leads ?? []} />
    </div>
  )
}
