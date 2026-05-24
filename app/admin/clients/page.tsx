import { ClientsTable } from '@/components/admin/clients-table'
import { createClient } from '@/lib/supabase/server'
import { Profile } from '@/types'

export default async function AdminClientsPage() {
  const supabase = await createClient()
  const { data: clients } = await supabase
    .from('profiles')
    .select('*')
    .order('created_at', { ascending: false })
    .returns<Profile[]>()

  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">Accounts</p>
        <h1 className="mt-3 text-4xl font-black">Clients</h1>
      </div>
      <ClientsTable clients={clients ?? []} />
    </div>
  )
}
