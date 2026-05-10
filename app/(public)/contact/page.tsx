import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch with Mayank Hete — research internships, AI/ML engineering roles, or collaboration.',
}

const socials = [
  { label: 'Email',    value: 'mayankrajeshhete@gmail.com', href: 'mailto:mayankrajeshhete@gmail.com', icon: '✉' },
  { label: 'LinkedIn', value: 'linkedin.com/in/mayankhete',  href: 'https://linkedin.com/in/mayankhete',  icon: 'in' },
  { label: 'GitHub',   value: 'github.com/Rancidcake',       href: 'https://github.com/Rancidcake',       icon: 'gh' },
  { label: 'Phone',    value: '+91 96575 88763',              href: 'tel:+919657588763',                   icon: '☎' },
]

export default function ContactPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <p className="font-mono text-xs text-soviet uppercase tracking-widest mb-4">// CONTACT</p>
      <h1 className="font-russo text-5xl uppercase tracking-tight text-[var(--fg)] mb-3">
        GET IN <span className="text-soviet">TOUCH</span>
      </h1>
      <p className="font-cormorant italic text-xl text-gold mb-12">
        Open to research internships and AI/ML engineering opportunities
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        {socials.map(({ label, value, href, icon }) => (
          <a
            key={label}
            href={href}
            target={href.startsWith('http') ? '_blank' : undefined}
            rel="noopener noreferrer"
            className="group border border-[var(--border-color)] p-6 flex items-center gap-5 hover:border-soviet transition-colors bg-[var(--card-bg)] card-3d"
          >
            <div className="w-12 h-12 border border-soviet flex items-center justify-center font-russo text-sm text-soviet group-hover:bg-soviet group-hover:text-paper transition-colors shrink-0">
              {icon}
            </div>
            <div>
              <p className="font-mono text-xs text-ash uppercase tracking-wider mb-1">{label}</p>
              <p className="font-inter text-sm text-[var(--fg)] group-hover:text-soviet transition-colors break-all">
                {value}
              </p>
            </div>
          </a>
        ))}
      </div>

      {/* Direct email form (mailto) */}
      <div className="border border-[var(--border-color)] p-8 relative overflow-hidden">
        <div className="absolute inset-y-0 right-0 w-24 opacity-5"
          style={{ background: 'repeating-linear-gradient(-45deg, transparent, transparent 8px, #C1121F 8px, #C1121F 10px)' }}
        />
        <h2 className="font-russo text-2xl uppercase tracking-wider text-[var(--fg)] mb-2">
          Send a Message
        </h2>
        <p className="font-inter text-sm text-ash mb-6">
          Prefer email? Click below to compose directly in your mail client.
        </p>
        <a
          href="mailto:mayankrajeshhete@gmail.com?subject=Opportunity%20%7C%20Portfolio&body=Hi%20Mayank%2C%0A%0A"
          className="bg-soviet text-paper font-russo text-sm uppercase tracking-widest px-8 py-4 hover:bg-glow transition-colors inline-block"
        >
          COMPOSE EMAIL ↗
        </a>

        <div className="mt-10 pt-8 border-t border-[var(--border-color)]">
          <p className="font-mono text-xs text-ash uppercase tracking-wider mb-4">Currently seeking</p>
          <ul className="space-y-2">
            {[
              'Research internships in AI/ML security',
              'AI/ML engineering roles at LLM-driven product teams',
              'PQC and quantum-security collaborations',
              'Open-source contributions and research partnerships',
            ].map(item => (
              <li key={item} className="flex items-start gap-2 font-inter text-sm text-[var(--ink-light)]">
                <span className="text-soviet mt-0.5">▶</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
