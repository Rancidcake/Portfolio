import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-void grid-bg">
      <div className="text-center">
        <p className="font-mono text-xs text-soviet uppercase tracking-widest mb-4">// 404 — NOT FOUND</p>
        <h1 className="font-russo text-8xl text-soviet mb-4">404</h1>
        <p className="font-cormorant italic text-2xl text-paper/70 mb-8">
          This page does not exist in the known universe.
        </p>
        <Link href="/" className="font-mono text-xs text-soviet hover:text-glow uppercase tracking-widest">
          ← Return to Base
        </Link>
      </div>
    </div>
  )
}
