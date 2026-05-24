import { Lead } from '@/types'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export function LeadsTable({ leads }: { leads: Lead[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Qualified leads</CardTitle>
      </CardHeader>
      <CardContent className="overflow-x-auto">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="text-white/50">
            <tr>
              <th className="py-3">Lead</th>
              <th>Company</th>
              <th>Budget</th>
              <th>Score</th>
              <th>Status</th>
              <th>Created</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {leads.map((lead) => (
              <tr key={lead.id}>
                <td className="py-4">
                  <p className="font-medium">{lead.name ?? 'Unknown'}</p>
                  <p className="text-white/50">{lead.email}</p>
                </td>
                <td>{lead.company ?? '-'}</td>
                <td>{lead.budget ?? '-'}</td>
                <td>
                  <span className="rounded-full bg-primary/15 px-3 py-1 text-primary">
                    {lead.qualification_score}
                  </span>
                </td>
                <td className="capitalize">{lead.status}</td>
                <td>{new Date(lead.created_at).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {!leads.length ? <p className="py-8 text-center text-white/55">No leads yet.</p> : null}
      </CardContent>
    </Card>
  )
}
