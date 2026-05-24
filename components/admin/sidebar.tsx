import Link from 'next/link'
import { LayoutDashboard, ShieldCheck, Users, WandSparkles } from 'lucide-react'

const links = [
  { href: '/admin', label: 'Overview', icon: LayoutDashboard },
  { href: '/admin/leads', label: 'Leads', icon: WandSparkles },
  { href: '/admin/clients', label: 'Clients', icon: Users },
]

export function AdminSidebar() {
  return (
    <aside className="hidden w-72 shrink-0 border-r border-white/10 bg-black/30 p-6 lg:block">
      <Link href="/admin" className="flex items-center gap-3 text-xl font-bold">
        <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-secondary">
          <ShieldCheck className="h-5 w-5" />
        </span>
        Nexora Admin
      </Link>
      <nav className="mt-10 space-y-2">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm text-white/70 transition hover:bg-white/10 hover:text-white"
          >
            <link.icon className="h-4 w-4" />
            {link.label}
          </Link>
        ))}
      </nav>
    </aside>
  )
}
