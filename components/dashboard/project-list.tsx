import { Project } from '@/types'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const fallbackProjects: Project[] = [
  {
    id: 'demo-1',
    client_id: 'demo',
    title: 'AI Sales Qualifier',
    description: 'Conversational lead routing with CRM enrichment and scoring.',
    status: 'active',
    service_type: 'AI Chatbots',
    start_date: null,
    end_date: null,
    progress: 68,
    created_at: new Date().toISOString(),
  },
  {
    id: 'demo-2',
    client_id: 'demo',
    title: 'Operations Copilot',
    description: 'Automated SOP search and exception handling for fulfillment teams.',
    status: 'review',
    service_type: 'Process Automation',
    start_date: null,
    end_date: null,
    progress: 86,
    created_at: new Date().toISOString(),
  },
]

export function ProjectList({ projects = fallbackProjects }: { projects?: Project[] | null }) {
  const rows = projects?.length ? projects : fallbackProjects

  return (
    <Card>
      <CardHeader>
        <CardTitle>Active projects</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {rows.map((project) => (
          <div key={project.id} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div>
                <p className="font-semibold">{project.title}</p>
                <p className="mt-1 text-sm text-white/55">{project.description}</p>
              </div>
              <span className="rounded-full bg-white/10 px-3 py-1 text-xs capitalize text-white/70">
                {project.status}
              </span>
            </div>
            <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-primary"
                style={{ width: `${Math.min(project.progress, 100)}%` }}
              />
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
