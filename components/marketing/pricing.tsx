import Link from 'next/link'
import { Check } from 'lucide-react'
import { servicePlans } from '@/lib/stripe'
import { formatCurrency } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'

export function Pricing() {
  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-primary">Pricing</p>
          <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
            Retainers for teams ready to move.
          </h2>
        </div>
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {servicePlans.map((plan) => (
            <Card key={plan.id} className={plan.popular ? 'border-primary/50 shadow-glow' : undefined}>
              <CardHeader>
                <div className="flex items-center justify-between gap-4">
                  <CardTitle>{plan.name}</CardTitle>
                  {plan.popular ? <Badge>Popular</Badge> : null}
                </div>
                <div className="pt-4">
                  <span className="text-4xl font-black">{formatCurrency(plan.price)}</span>
                  <span className="text-white/60">/{plan.interval}</span>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex gap-3 text-sm text-white/70">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button asChild className="w-full" variant={plan.popular ? 'default' : 'outline'}>
                  <Link href={`/signup?plan=${plan.id}`}>Choose {plan.name}</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
