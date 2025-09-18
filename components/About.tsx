// components/About.tsx
import Image from 'next/image'

export default function About() {
  return (
    <section id="about" className="relative py-24">
      <div className="absolute inset-0 -z-10">
        <Image
          src="/images/about-bg.jpg"
          alt="About background"
          fill
          className="object-cover object-center opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#072018]/80 to-[#072018]/95" />
      </div>

      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">About VerdantMind</h2>
          <p className="text-white/85 leading-relaxed">
            VerdantMind combines sustainable farming with advanced AI to deliver the freshest produce, 
            directly from our farms to your home. Our virtual agronomist analyzes soil, climate, and 
            crop conditions to ensure optimum harvest quality and traceability.
          </p>
          <ul className="mt-6 space-y-3 text-white/75">
            <li>🌱 Sustainable farming practices</li>
            <li>🤖 AI-powered crop insights</li>
            <li>📦 Fresh weekly harvest boxes</li>
          </ul>
        </div>

        <div className="relative rounded-3xl overflow-hidden shadow-2xl">
          <Image
            src="/images/about-farm.jpg"
            alt="Farmers working"
            width={600}
            height={400}
            className="object-cover"
          />
        </div>
      </div>
    </section>
  )
}
