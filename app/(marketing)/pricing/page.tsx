import { Pricing } from '@/components/marketing/pricing'

export default function PricingPage() {
  return (
    <main>
      <section className="px-6 py-20">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-primary">Plans</p>
          <h1 className="mt-4 text-5xl font-black tracking-tight sm:text-6xl">
            Choose the AI operating cadence that fits your team.
          </h1>
          <p className="mt-6 text-lg leading-8 text-white/70">
            Each plan combines strategy, implementation, measurement, and optimization in one
            monthly partnership.
          </p>
        </div>
      </section>
      <Pricing />
    </main>
  )
}
