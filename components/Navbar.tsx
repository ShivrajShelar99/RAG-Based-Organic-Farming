// components/Navbar.tsx
'use client'
import Link from 'next/link'
import { useState } from 'react'
import RagAssistant from './RagAssistant'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [ragOpen, setRagOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="backdrop-blur-md bg-black/25">
        <div className="container mx-auto px-6 py-3 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-green-600 flex items-center justify-center text-white font-bold">V</div>
            <div className="hidden sm:block">
              <div className="text-white font-semibold">VerdantMind</div>
              <div className="text-xs text-white/70">AI • Organic • Local</div>
            </div>
          </Link>

          <nav className="hidden md:flex gap-6 items-center">
            <a href="#about" className="text-white/90 hover:text-white">About</a>
            <a href="#products" className="text-white/90 hover:text-white">Products</a>
            <a href="#offers" className="text-white/90 hover:text-white">Offers</a>
            <a href="#contact" className="text-white/90 hover:text-white">Contact</a>
            <button onClick={() => setRagOpen(true)} className="ml-3 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-white hover:bg-white/15">
              RAG
            </button>
          </nav>

          <div className="md:hidden">
            <button onClick={() => setOpen(v => !v)} className="p-2 rounded-md text-white/90 border border-white/10">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none"><path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
            </button>
          </div>
        </div>
      </div>

      {/* mobile */}
      {open && (
        <div className="bg-white/6 backdrop-blur-md md:hidden">
          <div className="container mx-auto px-6 py-4 flex flex-col gap-3">
            <a href="#about" className="text-white/90">About</a>
            <a href="#products" className="text-white/90">Products</a>
            <a href="#offers" className="text-white/90">Offers</a>
            <a href="#contact" className="text-white/90">Contact</a>
          </div>
        </div>
      )}
      <RagAssistant open={ragOpen} onClose={() => setRagOpen(false)} />
    </header>
  )
}
