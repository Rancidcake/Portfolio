'use client'
import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'

const ASCII_NAME = [
  '███╗   ███╗ █████╗ ██╗   ██╗ █████╗ ███╗   ██╗██╗  ██╗',
  '████╗ ████║██╔══██╗╚██╗ ██╔╝██╔══██╗████╗  ██║██║ ██╔╝',
  '██╔████╔██║███████║ ╚████╔╝ ███████║██╔██╗ ██║█████╔╝ ',
  '██║╚██╔╝██║██╔══██║  ╚██╔╝  ██╔══██║██║╚██╗██║██╔═██╗ ',
  '██║ ╚═╝ ██║██║  ██║   ██║   ██║  ██║██║ ╚████║██║  ██╗',
  '╚═╝     ╚═╝╚═╝  ╚═╝   ╚═╝   ╚═╝  ╚═╝╚═╝  ╚═══╝╚═╝  ╚═╝',
]

const STATS = [
  { value: 3,      label: 'SCI Papers',    suffix: '×' },
  { value: 4,      label: 'Projects',      suffix: '+' },
  { value: 7.89,   label: 'CGPA',          suffix: '' },
  { value: 16,     label: 'Agent Pipeline', suffix: '-Agent' },
]

function useCountUp(target: number, duration = 2000, decimals = 0) {
  const [count, setCount] = useState(0)
  const ref = useRef<ReturnType<typeof setInterval> | null>(null)
  const started = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true
          const steps = 60
          const increment = target / steps
          let current = 0
          ref.current = setInterval(() => {
            current += increment
            if (current >= target) {
              setCount(target)
              if (ref.current) clearInterval(ref.current)
            } else {
              setCount(parseFloat(current.toFixed(decimals)))
            }
          }, duration / steps)
        }
      },
      { threshold: 0.1 }
    )
    const el = document.getElementById('stats-section')
    if (el) observer.observe(el)
    return () => { observer.disconnect(); if (ref.current) clearInterval(ref.current) }
  }, [target, duration, decimals])

  return count
}

function StatCard({ value, label, suffix, index }: { value: number; label: string; suffix: string; index: number }) {
  const decimals = value % 1 !== 0 ? 2 : 0
  const count = useCountUp(value, 1800, decimals)
  return (
    <div
      className="border border-[var(--border-color)] p-4 animate-fade-up bg-[var(--card-bg)]"
      style={{ animationDelay: `${index * 0.1}s`, animationFillMode: 'both' }}
    >
      <p className="font-russo text-3xl text-soviet">
        {value % 1 !== 0 ? count.toFixed(2) : count}{suffix}
      </p>
      <p className="font-mono text-xs text-ash uppercase tracking-wider mt-1">{label}</p>
    </div>
  )
}

export default function Hero() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const heroRef = useRef<HTMLDivElement>(null)

  function handleMouseMove(e: React.MouseEvent) {
    if (!heroRef.current) return
    const rect = heroRef.current.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2
    setMousePos({ x, y })
  }

  return (
    <section
      ref={heroRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-[calc(100vh-3.5rem)] grid-bg scanlines overflow-hidden flex flex-col justify-center"
    >
      {/* Background geometric decoration */}
      <div
        className="absolute top-0 right-0 w-96 h-96 border border-soviet/20 pointer-events-none"
        style={{ transform: `translate(${mousePos.x * -8}px, ${mousePos.y * -8}px)` }}
      />
      <div
        className="absolute top-8 right-8 w-80 h-80 border border-gold/10 pointer-events-none"
        style={{ transform: `translate(${mousePos.x * -12}px, ${mousePos.y * -12}px)` }}
      />
      <div className="absolute bottom-0 left-0 w-64 h-1 bg-soviet" />
      <div className="absolute top-0 left-0 w-1 h-40 bg-soviet" />
      <div className="absolute bottom-0 right-0 w-1 h-64 bg-gold/40" />

      {/* Soviet diagonal stripe */}
      <div className="absolute inset-y-0 right-0 w-32 opacity-10 pointer-events-none"
        style={{
          background: 'repeating-linear-gradient(-45deg, transparent, transparent 8px, #C1121F 8px, #C1121F 10px)',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 py-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left — text */}
          <div className="space-y-6 relative z-10">
            {/* ASCII name - desktop */}
            <div className="hidden xl:block">
              <pre className="font-mono text-[0.38rem] leading-tight text-soviet/80 select-none overflow-hidden">
                {ASCII_NAME.join('\n')}
              </pre>
            </div>

            {/* Big name - all sizes */}
            <div>
              <h1 className="font-russo text-6xl md:text-7xl lg:text-8xl uppercase tracking-tight leading-none">
                <span className="block text-[var(--fg)] animate-fade-up" style={{ animationDelay: '0.05s' }}>MAYANK</span>
                <span
                  className="block text-soviet animate-fade-up"
                  style={{
                    animationDelay: '0.1s',
                    textShadow: `2px 2px 0 #C9A227, 4px 4px 0 rgba(193,18,31,0.3)`,
                  }}
                >
                  HETE
                </span>
              </h1>
            </div>

            <div className="animate-fade-up" style={{ animationDelay: '0.2s' }}>
              <p className="font-cormorant text-xl italic text-gold">
                Agentic AI · Post-Quantum Cryptography · ML Governance
              </p>
              <p className="font-inter text-sm text-ash mt-2">
                Final-year B.Tech CSE · Symbiosis Institute of Technology, Pune
              </p>
            </div>

            <div className="animate-fade-up" style={{ animationDelay: '0.3s' }}>
              <p className="font-inter text-base text-[var(--ink-light)] max-w-lg leading-relaxed">
                Building at the frontier of quantum-resistant systems and multi-agent LLM pipelines.
                3× SCI-indexed researcher. Currently architecting{' '}
                <span className="font-mono text-soviet">PIZDA</span> — an AI governance control plane
                for the EU AI Act era.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 animate-fade-up" style={{ animationDelay: '0.4s' }}>
              <Link
                href="/projects"
                className="bg-soviet text-paper font-russo text-sm uppercase tracking-widest px-6 py-3 hover:bg-glow transition-colors"
              >
                VIEW PROJECTS
              </Link>
              <Link
                href="/contact"
                className="border border-soviet text-soviet font-russo text-sm uppercase tracking-widest px-6 py-3 hover:bg-soviet hover:text-paper transition-colors"
              >
                GET IN TOUCH
              </Link>
              <a
                href="https://github.com/Rancidcake"
                target="_blank" rel="noopener noreferrer"
                className="border border-[var(--border-color)] text-ash font-mono text-xs uppercase tracking-widest px-4 py-3 hover:border-gold hover:text-gold transition-colors"
              >
                GITHUB ↗
              </a>
            </div>

            <div className="font-mono text-xs text-ash animate-fade-up" style={{ animationDelay: '0.5s' }}>
              <span className="text-soviet">▶</span> Available for research internships & AI/ML engineering roles
            </div>
          </div>

          {/* Right — photo + decorations */}
          <div className="relative flex justify-center lg:justify-end animate-fade-up" style={{ animationDelay: '0.25s' }}>
            <div
              className="relative"
              style={{
                transform: `perspective(800px) rotateY(${mousePos.x * -4}deg) rotateX(${mousePos.y * 2}deg)`,
                transition: 'transform 0.1s ease-out',
              }}
            >
              {/* Geometric frame */}
              <div className="absolute -top-4 -left-4 w-full h-full border-2 border-soviet/40" />
              <div className="absolute -bottom-4 -right-4 w-full h-full border border-gold/30" />

              <div className="relative w-72 h-80 md:w-80 md:h-96 overflow-hidden">
                <Image
                  src="/images/mayank-profile.jpg"
                  alt="Mayank Hete in Hanoi, Vietnam"
                  fill
                  className="object-cover object-top"
                  priority
                />
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-void/60 via-transparent to-transparent" />
              </div>

              {/* Location badge */}
              <div className="absolute bottom-4 left-4 bg-void/90 border border-soviet px-3 py-1.5">
                <p className="font-mono text-xs text-soviet">📍 Hanoi, Vietnam — SCI 2026</p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats row */}
        <div id="stats-section" className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-16 animate-fade-up" style={{ animationDelay: '0.5s' }}>
          {STATS.map((s, i) => (
            <StatCard key={s.label} {...s} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
