import { Services } from '@/components/marketing/services'
import { Testimonials } from '@/components/marketing/testimonials'

export default function ServicesPage() {
  return (
    <main>
      <section className="px-6 py-20">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-primary">Capabilities</p>
          <h1 className="mt-4 text-5xl font-black tracking-tight sm:text-6xl">
            AI systems designed for measurable operating leverage.
          </h1>
          <p className="mt-6 text-lg leading-8 text-white/70">
            From lead qualification to back-office automation, Nexora maps the workflows,
            data, and decision points that keep your team moving.
          </p>
        </div>
      </section>
      <Services />
      <Testimonials />
    </main>
  )
}
