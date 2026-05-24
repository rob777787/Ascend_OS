import Link from 'next/link'
import { ArrowRight, Sparkles } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

export function Hero() {
  return (
    <section className="relative overflow-hidden px-6 py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <Badge className="mb-6 gap-2">
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            AI operating systems for revenue teams
          </Badge>
          <h1 className="max-w-4xl text-5xl font-black tracking-tight sm:text-7xl">
            Automate the work that slows your growth.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/70">
            Nexora designs AI chatbots, workflow automation, analytics, and custom model
            systems that turn fragmented operations into compounding leverage.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/pricing">
                View plans <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/services">Explore services</Link>
            </Button>
          </div>
        </div>
        <div className="glass relative rounded-[2rem] p-6 shadow-glow">
          <div className="rounded-[1.5rem] border border-white/10 bg-black/30 p-5">
            <div className="mb-5 flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-red-400" />
              <span className="h-3 w-3 rounded-full bg-yellow-400" />
              <span className="h-3 w-3 rounded-full bg-green-400" />
            </div>
            <div className="space-y-4">
              {[
                ['Lead captured', 'AI qualified Acme Ops at 86/100'],
                ['Workflow automated', 'Sales handoff time down 64%'],
                ['Insight generated', 'Churn-risk cohort detected'],
              ].map(([title, body]) => (
                <div key={title} className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                  <p className="text-sm font-semibold text-primary">{title}</p>
                  <p className="mt-1 text-white/70">{body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
