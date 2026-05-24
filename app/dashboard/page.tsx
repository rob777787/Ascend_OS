import { Activity, Clock, FolderKanban, WalletCards } from 'lucide-react'
import { ProjectList } from '@/components/dashboard/project-list'
import { StatsCard } from '@/components/dashboard/stats-card'
import { createClient } from '@/lib/supabase/server'
import { Project } from '@/types'

export default async function DashboardPage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  const { data: projects } = user
    ? await supabase
        .from('projects')
        .select('*')
        .eq('client_id', user.id)
        .order('created_at', { ascending: false })
        .returns<Project[]>()
    : { data: [] }

  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">Client portal</p>
        <h1 className="mt-3 text-4xl font-black">Dashboard</h1>
      </div>
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        <StatsCard title="Active projects" value={String(projects?.length ?? 0)} detail="In your workspace" icon={FolderKanban} />
        <StatsCard title="Automation health" value="98%" detail="Last 30 days" icon={Activity} />
        <StatsCard title="Open invoices" value="$0" detail="No action needed" icon={WalletCards} />
        <StatsCard title="Next review" value="Tue" detail="Strategy sync" icon={Clock} />
      </div>
      <ProjectList projects={projects} />
    </div>
  )
}
