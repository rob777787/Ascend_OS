import Link from 'next/link'
import { BarChart3, CreditCard, FolderKanban, Home, LogOut } from 'lucide-react'
import { Profile } from '@/types'
import { Button } from '@/components/ui/button'

const links = [
  { href: '/dashboard', label: 'Overview', icon: Home },
  { href: '/dashboard/projects', label: 'Projects', icon: FolderKanban },
  { href: '/dashboard/billing', label: 'Billing', icon: CreditCard },
]

export function DashboardSidebar({ profile }: { profile: Profile | null }) {
  return (
    <aside className="hidden w-72 shrink-0 border-r border-white/10 bg-black/20 p-6 lg:flex lg:flex-col">
      <Link href="/dashboard" className="flex items-center gap-3 text-xl font-bold">
        <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
          <BarChart3 className="h-5 w-5" />
        </span>
        Nexora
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
      <div className="mt-auto rounded-3xl border border-white/10 bg-white/5 p-4">
        <p className="font-semibold">{profile?.full_name ?? 'Client workspace'}</p>
        <p className="mt-1 truncate text-sm text-white/50">{profile?.email ?? 'Signed in'}</p>
        <Button asChild variant="ghost" className="mt-4 w-full justify-start">
          <Link href="/login">
            <LogOut className="mr-2 h-4 w-4" />
            Switch account
          </Link>
        </Button>
      </div>
    </aside>
  )
}
