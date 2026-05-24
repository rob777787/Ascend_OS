import { CreditCard, ReceiptText } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { createClient } from '@/lib/supabase/server'
import { formatCurrency } from '@/lib/utils'
import { Invoice, Subscription } from '@/types'

export default async function BillingPage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  const [{ data: subscriptions }, { data: invoices }] = user
    ? await Promise.all([
        supabase
          .from('subscriptions')
          .select('*')
          .eq('client_id', user.id)
          .order('created_at', { ascending: false })
          .returns<Subscription[]>(),
        supabase
          .from('invoices')
          .select('*')
          .eq('client_id', user.id)
          .order('created_at', { ascending: false })
          .returns<Invoice[]>(),
      ])
    : [{ data: [] }, { data: [] }]

  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">Finance</p>
        <h1 className="mt-3 text-4xl font-black">Billing</h1>
      </div>
      <div className="grid gap-5 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CreditCard className="h-8 w-8 text-primary" />
            <CardTitle>Subscriptions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {subscriptions?.length ? (
              subscriptions.map((subscription) => (
                <div key={subscription.id} className="rounded-2xl border border-white/10 p-4">
                  <p className="font-semibold capitalize">{subscription.plan}</p>
                  <p className="text-sm text-white/55">
                    {subscription.status} through{' '}
                    {new Date(subscription.current_period_end).toLocaleDateString()}
                  </p>
                </div>
              ))
            ) : (
              <p className="text-white/60">No active subscription found.</p>
            )}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <ReceiptText className="h-8 w-8 text-primary" />
            <CardTitle>Invoices</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {invoices?.length ? (
              invoices.map((invoice) => (
                <div key={invoice.id} className="flex justify-between rounded-2xl border border-white/10 p-4">
                  <span>{new Date(invoice.created_at).toLocaleDateString()}</span>
                  <span>{formatCurrency(invoice.amount, invoice.currency)}</span>
                </div>
              ))
            ) : (
              <p className="text-white/60">No invoices yet.</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
