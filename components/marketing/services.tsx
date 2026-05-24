import { Bot, BrainCircuit, DatabaseZap, LineChart, MessageSquare, Workflow } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const services = [
  {
    icon: MessageSquare,
    title: 'AI Chatbots',
    description: 'Conversion-focused assistants for lead capture, support, and internal enablement.',
  },
  {
    icon: Workflow,
    title: 'Process Automation',
    description: 'Workflow orchestration across sales, operations, finance, and customer success.',
  },
  {
    icon: LineChart,
    title: 'Data Analytics',
    description: 'Decision dashboards, forecasting, and anomaly detection connected to your stack.',
  },
  {
    icon: BrainCircuit,
    title: 'Custom AI Models',
    description: 'Domain-specific AI experiences grounded in your data, workflows, and guardrails.',
  },
  {
    icon: DatabaseZap,
    title: 'CRM Integration',
    description: 'Clean handoffs, enrichment, and automations across HubSpot, Salesforce, and more.',
  },
  {
    icon: Bot,
    title: 'Content AI',
    description: 'Reusable systems for campaign briefs, research, personalization, and approvals.',
  },
]

export function Services() {
  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-primary">Services</p>
          <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
            Built around the bottlenecks in your business.
          </h2>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Card key={service.title}>
              <CardHeader>
                <service.icon className="h-8 w-8 text-primary" />
                <CardTitle>{service.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-white/65">{service.description}</CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
