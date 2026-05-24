import { ProjectList } from '@/components/dashboard/project-list'
import { createClient } from '@/lib/supabase/server'
import { Project } from '@/types'

export default async function ProjectsPage() {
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
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">Delivery</p>
        <h1 className="mt-3 text-4xl font-black">Projects</h1>
      </div>
      <ProjectList projects={projects} />
    </div>
  )
}
