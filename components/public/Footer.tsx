import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border-color)] mt-24 py-12">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <p className="font-russo text-lg text-soviet mb-1">MAYANK HETE</p>
          <p className="font-mono text-xs text-ash">Agentic AI · PQC · ML Governance</p>
          <p className="font-mono text-xs text-ash mt-1">SIT Pune · B.Tech CSE · Expected 2027</p>
        </div>
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-ash mb-3">Links</p>
          <nav className="flex flex-col gap-2">
            {[
              { href: '/projects',     label: 'Projects' },
              { href: '/publications', label: 'Research' },
              { href: '/news',         label: 'News' },
              { href: '/contact',      label: 'Contact' },
              { href: '/news/rss.xml', label: 'RSS Feed' },
            ].map(({ href, label }) => (
              <Link key={href} href={href} className="font-mono text-xs text-ash hover:text-soviet transition-colors">
                {label}
              </Link>
            ))}
          </nav>
        </div>
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-ash mb-3">Connect</p>
          <div className="flex flex-col gap-2">
            {[
              { href: 'https://linkedin.com/in/mayankhete', label: 'LinkedIn' },
              { href: 'https://github.com/Rancidcake',      label: 'GitHub' },
              { href: 'mailto:mayankrajeshhete@gmail.com',  label: 'Email' },
            ].map(({ href, label }) => (
              <a key={href} href={href} target="_blank" rel="noopener noreferrer"
                className="font-mono text-xs text-ash hover:text-soviet transition-colors">
                {label} ↗
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 mt-8 pt-6 border-t border-[var(--border-color)] flex flex-col md:flex-row justify-between items-start md:items-center gap-2">
        <p className="font-mono text-xs text-ash">© {new Date().getFullYear()} Mayank Hete. All rights reserved.</p>
        <p className="font-mono text-xs text-ash">Pune, India · +91 96575 88763</p>
      </div>
    </footer>
  )
}
