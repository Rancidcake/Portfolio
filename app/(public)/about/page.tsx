import Image from 'next/image'
import type { Metadata } from 'next'
import Badge from '@/components/ui/Badge'

export const metadata: Metadata = {
  title: 'About',
  description: 'Learn about Mayank Hete — final-year CS engineer at SIT Pune specializing in Agentic AI, Post-Quantum Cryptography, and ML governance.',
}

const skills = {
  'Programming': ['Python', 'C', 'C++', 'Java', 'JavaScript', 'TypeScript', 'SQL', 'Go', 'Shell Scripting'],
  'AI / ML': ['Large Language Models', 'Agentic AI', 'RAG', 'NLP', 'Prompt Engineering', 'Fine-tuning', 'Hugging Face'],
  'AI Frameworks': ['LangChain', 'LangGraph', 'LlamaIndex', 'CrewAI', 'AutoGen', 'MCP', 'Multi-Agent Orchestration'],
  'Vector DBs': ['FAISS', 'ChromaDB', 'Pinecone'],
  'Post-Quantum': ['CRYSTALS-Kyber', 'CRYSTALS-Dilithium', 'Lattice KEM', 'liboqs', 'QUIC', 'mTLS', 'NIST PQC'],
  'Cloud & Infra': ['Docker', 'AWS (EC2, CloudWatch)', 'GCP', 'Redis', 'PostgreSQL', 'FastAPI', 'Firebase', 'WebSocket'],
  'Domain': ['Basel III Pillar-2', 'EU AI Act', 'Indian Legal Systems', 'Telecom Security'],
}

const achievements = [
  {
    title: '1st Rank — PBL-2, CS Department',
    org: 'Symbiosis Institute of Technology, Pune',
    year: '2025',
    detail: 'Group 61 (Anshul Mandekar, Avi Gupta, Aman Vats, Mayank Hete) — judged #1 by industry experts across the entire CS department.',
    image: '/images/pbl-first-rank.jpg',
  },
  {
    title: 'Top 10 Finalist',
    org: 'TrackShift Hackathon, Plaksha University',
    year: '2025',
    detail: 'Selected among top 10 teams nationally.',
    image: null,
  },
  {
    title: 'Organizing Committee — ProTech 2026',
    org: 'SIT Pune',
    year: '2026',
    detail: 'Built RBAC judging system in Firestore + JavaScript; managed 700+ participants across 300+ teams.',
    image: null,
  },
  {
    title: 'Cybersecurity Coordinator',
    org: 'ACM SITP Chapter, SIT Pune',
    year: '2025',
    detail: 'Led cybersecurity initiatives for the ACM student chapter.',
    image: null,
  },
  {
    title: 'Design & Media Coordinator',
    org: 'Google Developer Student Clubs, SIT Pune',
    year: '2024–2025',
    detail: 'Coordinated design and media for 500+ member GDSC chapter.',
    image: null,
  },
  {
    title: 'Top 5 — Microsoft Copilot Challenge',
    org: 'SIT Pune',
    year: '2024',
    detail: 'Placed top 5 at the Microsoft Copilot Challenge.',
    image: null,
  },
]

const certifications = [
  { name: 'LangChain Academy: Introduction to LangChain', year: '2026' },
  { name: 'Full Stack Generative & Agentic AI — Udemy (32.5 hrs)', year: '2026' },
  { name: 'Cloud Computing Fundamentals — IBM SkillsBuild', year: '2026' },
]

export default function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      {/* Header */}
      <div className="border-b border-[var(--border-color)] pb-12 mb-12">
        <p className="font-mono text-xs text-soviet uppercase tracking-widest mb-4">// ABOUT</p>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
          <div className="lg:col-span-2">
            <h1 className="font-russo text-5xl md:text-6xl uppercase tracking-tight text-[var(--fg)] mb-2">
              MAYANK<br />
              <span className="text-soviet">HETE</span>
            </h1>
            <p className="font-cormorant italic text-xl text-gold mb-6">
              Final-year Computer Science Engineer · Researcher · Builder
            </p>
            <div className="space-y-4 font-inter text-base text-[var(--ink-light)] leading-relaxed">
              <p>
                I&apos;m a final-year B.Tech Computer Science student at Symbiosis Institute of Technology,
                Pune (CGPA: 7.89/10), working at the intersection of Agentic AI, Post-Quantum Cryptography,
                and ML governance.
              </p>
              <p>
                My research focuses on quantum-resistant communications and multi-agent LLM systems.
                I&apos;ve published three SCI-indexed conference papers at SCI 2026 (Swinburne University, Vietnam, April 2026)
                — on adaptive PQC key-encapsulation over multipath QUIC, LLM-based courtroom simulation for Indian civil law,
                and GAN architectures for urban digital twins.
              </p>
              <p>
                Currently I&apos;m building <span className="font-mono text-soviet">PIZDA</span> — a Policy Intelligence for
                Zero-Trust Decision Automation system — an AI governance control plane that intercepts every LLM request
                to enforce EU AI Act, GDPR, and data sovereignty policies.
              </p>
              <p>
                I&apos;m seeking research internships and AI/ML engineering roles in security-focused or LLM-driven product teams.
                My work spans agentic pipelines, PQC authentication systems, legal AI, and financial explainability.
              </p>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -top-3 -left-3 w-full h-full border border-soviet/30" />
            <div className="relative overflow-hidden">
              <Image
                src="/images/mayank-profile.jpg"
                alt="Mayank Hete"
                width={400}
                height={480}
                className="object-cover object-top w-full"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-void/60 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <p className="font-mono text-xs text-soviet">Hanoi, Vietnam · SCI 2026</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Contact & Education */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
        <div>
          <h2 className="section-heading font-russo text-xl uppercase tracking-widest mb-6">Contact</h2>
          <div className="space-y-2 font-mono text-sm">
            {[
              { label: 'Email', value: 'mayankrajeshhete@gmail.com', href: 'mailto:mayankrajeshhete@gmail.com' },
              { label: 'Phone', value: '+91 96575 88763', href: 'tel:+919657588763' },
              { label: 'LinkedIn', value: 'linkedin.com/in/mayankhete', href: 'https://linkedin.com/in/mayankhete' },
              { label: 'GitHub', value: 'github.com/Rancidcake', href: 'https://github.com/Rancidcake' },
              { label: 'Location', value: 'Pune, India', href: null },
            ].map(({ label, value, href }) => (
              <div key={label} className="flex gap-4">
                <span className="text-ash w-20 shrink-0">{label}</span>
                {href ? (
                  <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer"
                    className="text-soviet hover:text-glow">
                    {value}
                  </a>
                ) : (
                  <span className="text-[var(--fg)]">{value}</span>
                )}
              </div>
            ))}
          </div>
        </div>
        <div>
          <h2 className="section-heading font-russo text-xl uppercase tracking-widest mb-6">Education</h2>
          <div className="border-l-2 border-soviet pl-5">
            <p className="font-russo text-base uppercase text-[var(--fg)]">B.Tech — Computer Science & Engineering</p>
            <p className="font-cormorant italic text-gold text-lg">Symbiosis Institute of Technology, Pune</p>
            <p className="font-mono text-xs text-ash mt-1">Expected April 2027 · CGPA: 7.89/10</p>
            <div className="mt-3">
              <p className="font-mono text-xs text-ash uppercase tracking-wider mb-2">Relevant Coursework</p>
              <div className="flex flex-wrap gap-2">
                {['Cryptography', 'Network Security', 'Data Analytics', 'DBMS', 'Systems Programming'].map(c => (
                  <Badge key={c} variant="ghost">{c}</Badge>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Skills */}
      <div className="mb-16">
        <h2 className="section-heading font-russo text-2xl uppercase tracking-widest mb-8">Technical Skills</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {Object.entries(skills).map(([category, items]) => (
            <div key={category} className="bg-[var(--card-bg)] border border-[var(--border-color)] p-5">
              <p className="font-mono text-xs text-soviet uppercase tracking-widest mb-3">{category}</p>
              <div className="flex flex-wrap gap-2">
                {items.map(skill => (
                  <Badge key={skill} variant="ghost">{skill}</Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Achievements */}
      <div className="mb-16">
        <h2 className="section-heading font-russo text-2xl uppercase tracking-widest mb-8">
          Leadership & Achievements
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {achievements.map((a, i) => (
            <div key={i} className="bg-[var(--card-bg)] border border-[var(--border-color)] p-6 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-soviet" />
              <div className="pl-4">
                <div className="flex items-start justify-between gap-2 mb-1">
                  <p className="font-russo text-sm uppercase tracking-wide text-[var(--fg)]">{a.title}</p>
                  <Badge variant="gold">{a.year}</Badge>
                </div>
                <p className="font-mono text-xs text-soviet mb-2">{a.org}</p>
                <p className="font-inter text-sm text-ash">{a.detail}</p>
                {a.image && (
                  <div className="mt-4 relative h-48 overflow-hidden border border-[var(--border-color)]">
                    <Image
                      src={a.image}
                      alt={a.title}
                      fill
                      className="object-contain bg-void"
                    />
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Certifications */}
      <div>
        <h2 className="section-heading font-russo text-2xl uppercase tracking-widest mb-8">Certifications</h2>
        <div className="space-y-3">
          {certifications.map((c, i) => (
            <div key={i} className="flex items-center justify-between border-b border-[var(--border-color)] pb-3">
              <p className="font-inter text-sm text-[var(--fg)]">{c.name}</p>
              <Badge variant="ghost">{c.year}</Badge>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
