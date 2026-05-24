import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { getStripe, servicePlans } from '@/lib/stripe'

export async function GET(req: NextRequest) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.redirect(new URL('/login', req.url))
  }

  const planId = req.nextUrl.searchParams.get('plan') ?? 'growth'
  const plan = servicePlans.find((item) => item.id === planId)

  if (!plan || !plan.stripe_price_id) {
    return NextResponse.json({ error: 'Invalid or unconfigured plan' }, { status: 400 })
  }

  const stripe = getStripe()
  const session = await stripe.checkout.sessions.create({
    mode: 'subscription',
    customer_email: user.email,
    line_items: [{ price: plan.stripe_price_id, quantity: 1 }],
    success_url: new URL('/dashboard/billing?checkout=success', req.url).toString(),
    cancel_url: new URL('/pricing?checkout=cancelled', req.url).toString(),
    metadata: {
      userId: user.id,
      planId: plan.id,
    },
    subscription_data: {
      metadata: {
        userId: user.id,
        planId: plan.id,
      },
    },
  })

  return NextResponse.redirect(session.url ?? new URL('/dashboard/billing', req.url))
}
