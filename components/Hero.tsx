// components/Hero.tsx
'use client'
import Image from 'next/image'
import { motion } from 'framer-motion'
import Link from 'next/link'

export default function Hero() {
  return (
    <section className="relative hero-3d">
      {/* full-bleed background image */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="/images/farm1.jpg"
          alt="Verdant field"
          fill
          className="object-cover object-center filter saturate-110 contrast-95"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#072018]/55 via-[#072018]/35 to-[#072018]/65"></div>
      </div>

      <div className="container mx-auto px-6 py-24">
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          {/* left content */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              className="glass-card p-8 rounded-3xl shadow-card-lg border border-white/6"
              style={{ transformStyle: 'preserve-3d' }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-green-600 flex items-center justify-center text-white font-semibold shadow-glow">V</div>
                <div>
                  <div className="text-xs text-white/90 uppercase tracking-wide">New feature</div>
                  <div className="text-sm text-white/70">AI Agronomy • RAG-powered</div>
                </div>
              </div>

              <h1 className="hero-heading text-white text-4xl md:text-5xl lg:text-6xl font-display font-extrabold leading-tight">
                Your Guide to Modern Agriculture
              </h1>

              <p className="mt-4 text-white/85 max-w-2xl text-lg">
                Explore cutting-edge insights and get practical, actionable guidance from our AI agronomist.
                Diagnose plant health, discover sustainable treatment ideas, and receive tailored subscription boxes.
              </p>

              <div className="mt-6 flex gap-4 items-center">
                <Link href="#products" className="btn-cta inline-flex items-center gap-3 bg-white text-[#072018] px-6 py-3 rounded-full font-medium shadow">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none"><path d="M3 12h18M3 6h18M3 18h18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
                  Explore Products
                </Link>

                <motion.a
                  whileHover={{ scale: 1.03 }}
                  href="#contact"
                  className="inline-flex items-center gap-3 px-5 py-3 rounded-full border border-white/20 text-white/95"
                >
                  <svg className="w-4 h-4 -ml-1" viewBox="0 0 24 24" fill="none"><path d="M12 2v20M2 12h20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
                  Contact us
                </motion.a>
              </div>

              <div className="mt-6 flex gap-4 items-center text-sm text-white/75">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-400 rounded-full" />
                  <div>100% Organic • Traceable</div>
                </div>
                <div className="hidden md:flex items-center gap-2">•</div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-yellow-300 rounded-full" />
                  <div>Weekly Harvest Boxes</div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* right visual card stack */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="relative"
            >
              {/* stacked cards to create depth */}
              <div className="absolute -left-6 -top-6 w-[85%] h-56 rounded-2xl bg-white/4 border border-white/6 blur-[6px] transform rotate-2" />
              <div className="absolute -right-8 top-8 w-[85%] h-56 rounded-2xl bg-white/6 border border-white/6 transform -rotate-2" />
              <div className="rounded-3xl overflow-hidden shadow-2xl glass-card border border-white/6">
                <div className="relative h-64">
                  <Image src="/images/farm2.jpg" alt="farm sample" fill className="object-cover object-center" />
                </div>
                <div className="p-4 bg-gradient-to-t from-black/10 to-transparent">
                  <div className="text-sm text-white/90 font-semibold">Farm Fresh — Harvested Today</div>
                  <div className="text-xs text-white/70 mt-1">Tomatoes • Basil • Baby Spinach</div>
                  <div className="mt-3 flex items-center gap-3">
                    <div className="rounded-full bg-white/10 px-3 py-1 text-xs text-white">Seasonal</div>
                    <div className="rounded-full bg-white/10 px-3 py-1 text-xs text-white">Local</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
