import Link from 'next/link'
import ThemeToggle from '@/components/ui/ThemeToggle'
import AdminSignOut from '@/components/admin/AdminSignOut'

const navItems = [
  { href: '/admin',              label: 'DASHBOARD' },
  { href: '/admin/news',         label: 'NEWS' },
  { href: '/admin/news/new',     label: '+ NEW POST' },
  { href: '/admin/projects',     label: 'PROJECTS' },
  { href: '/admin/publications', label: 'PUBLICATIONS' },
]

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex">
      {/* Sidebar */}
      <aside className="w-56 border-r border-[var(--border-color)] bg-[var(--surface)] hidden md:flex flex-col">
        <div className="p-5 border-b border-[var(--border-color)]">
          <Link href="/" className="font-mono text-xs text-ash hover:text-soviet block mb-1">← PUBLIC SITE</Link>
          <p className="font-russo text-lg text-soviet">ADMIN</p>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {navItems.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="block font-mono text-xs uppercase tracking-wider px-3 py-2 text-ash hover:text-[var(--fg)] hover:bg-[var(--card-bg)] transition-colors"
            >
              {label}
            </Link>
          ))}
        </nav>
        <div className="p-4 border-t border-[var(--border-color)] space-y-3">
          <ThemeToggle />
          <AdminSignOut />
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile header */}
        <header className="md:hidden border-b border-[var(--border-color)] bg-[var(--surface)] px-4 h-14 flex items-center justify-between">
          <p className="font-russo text-base text-soviet">ADMIN</p>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <AdminSignOut />
          </div>
        </header>
        <main className="flex-1 overflow-auto p-6">
          {children}
        </main>
      </div>
    </div>
  )
}
