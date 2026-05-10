'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { cn } from '@/lib/utils'
import ThemeToggle from '@/components/ui/ThemeToggle'

const links = [
  { href: '/',             label: 'HOME' },
  { href: '/about',        label: 'ABOUT' },
  { href: '/projects',     label: 'PROJECTS' },
  { href: '/publications', label: 'RESEARCH' },
  { href: '/experience',   label: 'EXPERIENCE' },
  { href: '/news',         label: 'NEWS' },
  { href: '/contact',      label: 'CONTACT' },
]

export default function Nav() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-[var(--border-color)] bg-[var(--bg)]/90 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between">
          <Link
            href="/"
            className="font-russo text-sm tracking-widest uppercase text-soviet hover:text-glow transition-colors"
          >
            MH
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-6">
            {links.map(({ href, label }) => {
              const active = href === '/' ? pathname === '/' : pathname.startsWith(href)
              return (
                <Link
                  key={href}
                  href={href}
                  className={cn(
                    'font-mono text-xs uppercase tracking-wider transition-colors',
                    active
                      ? 'text-soviet border-b-2 border-soviet pb-0.5'
                      : 'text-ash hover:text-[var(--fg)]'
                  )}
                >
                  {label}
                </Link>
              )
            })}
          </nav>

          <div className="flex items-center gap-4">
            <ThemeToggle />
            {/* Hamburger */}
            <button
              onClick={() => setOpen(!open)}
              className="md:hidden flex flex-col gap-1.5 p-1"
              aria-label="Toggle menu"
            >
              <span className={cn('w-5 h-0.5 bg-current transition-transform', open && 'rotate-45 translate-y-2')} />
              <span className={cn('w-5 h-0.5 bg-current transition-opacity', open && 'opacity-0')} />
              <span className={cn('w-5 h-0.5 bg-current transition-transform', open && '-rotate-45 -translate-y-2')} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full-screen menu */}
      {open && (
        <div className="fixed inset-0 z-40 bg-void flex flex-col items-center justify-center gap-8 md:hidden">
          {links.map(({ href, label }) => {
            const active = href === '/' ? pathname === '/' : pathname.startsWith(href)
            return (
              <Link
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className={cn(
                  'font-russo text-2xl uppercase tracking-widest',
                  active ? 'text-soviet' : 'text-paper hover:text-soviet transition-colors'
                )}
              >
                {label}
              </Link>
            )
          })}
        </div>
      )}
    </>
  )
}
