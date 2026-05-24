import { Profile } from '@/types'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export function ClientsTable({ clients }: { clients: Profile[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Clients</CardTitle>
      </CardHeader>
      <CardContent className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="text-white/50">
            <tr>
              <th className="py-3">Name</th>
              <th>Email</th>
              <th>Company</th>
              <th>Role</th>
              <th>Joined</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {clients.map((client) => (
              <tr key={client.id}>
                <td className="py-4 font-medium">{client.full_name}</td>
                <td>{client.email}</td>
                <td>{client.company ?? '-'}</td>
                <td className="capitalize">{client.role}</td>
                <td>{new Date(client.created_at).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {!clients.length ? <p className="py-8 text-center text-white/55">No clients yet.</p> : null}
      </CardContent>
    </Card>
  )
}
