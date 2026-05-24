import Stripe from 'stripe'

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2024-06-20',
})

export const servicePlans = [
  {
    id: 'starter',
    name: 'Starter',
    price: 250000,
    interval: 'month',
    stripe_price_id: process.env.NEXT_PUBLIC_STRIPE_STARTER_PRICE_ID ?? '',
    features: [
      'AI opportunity audit',
      'One production automation',
      'Monthly optimization report',
      'Email support',
    ],
  },
  {
    id: 'growth',
    name: 'Growth',
    price: 750000,
    interval: 'month',
    stripe_price_id: process.env.NEXT_PUBLIC_STRIPE_GROWTH_PRICE_ID ?? '',
    features: [
      'Multi-workflow automation',
      'Custom chatbot deployment',
      'CRM and analytics integrations',
      'Priority support',
    ],
    popular: true,
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: 1500000,
    interval: 'month',
    stripe_price_id: process.env.NEXT_PUBLIC_STRIPE_ENTERPRISE_PRICE_ID ?? '',
    features: [
      'Dedicated AI strategist',
      'Custom model development',
      'Security and compliance reviews',
      'Executive business reviews',
    ],
  },
] as const
