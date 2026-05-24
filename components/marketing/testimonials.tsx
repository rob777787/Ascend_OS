import { Card, CardContent } from '@/components/ui/card'

const testimonials = [
  {
    quote:
      'Nexora turned our scattered sales process into a responsive AI workflow that books meetings while our team sleeps.',
    name: 'Maya Chen',
    role: 'VP Revenue, Northstar Labs',
  },
  {
    quote:
      'The analytics layer paid for itself within the first month by showing exactly where fulfillment was leaking margin.',
    name: 'Andre Lewis',
    role: 'COO, Cascade Health',
  },
  {
    quote:
      'They think like operators, not just technologists. Every automation shipped with adoption and governance in mind.',
    name: 'Priya Shah',
    role: 'Founder, Atlas Studio',
  },
]

export function Testimonials() {
  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-5 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.name}>
              <CardContent className="pt-6">
                <p className="text-lg leading-8 text-white/80">&ldquo;{testimonial.quote}&rdquo;</p>
                <div className="mt-6">
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="text-sm text-white/50">{testimonial.role}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
