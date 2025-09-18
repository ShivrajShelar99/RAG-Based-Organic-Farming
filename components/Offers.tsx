// components/Offers.tsx
import Image from 'next/image'

export default function Offers() {
  return (
    <section id="offers" className="relative py-24">
      <div className="absolute inset-0 -z-10">
        <Image
          src="/images/offers-bg.jpg"
          alt="Offers background"
          fill
          className="object-cover object-center opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#072018]/85 to-[#072018]/95" />
      </div>

      <div className="container mx-auto px-6 text-center text-white">
        <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">Special Offers</h2>
        <p className="text-white/85 max-w-2xl mx-auto mb-12">
          Subscribe to our weekly harvest box and enjoy discounts, seasonal delicacies, 
          and personalized farming insights powered by AI.
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="glass-card p-6 rounded-2xl shadow-card-lg">
            <h3 className="text-xl font-semibold">Weekly Box</h3>
            <p className="mt-2 text-white/75">Get curated produce every week at 15% off.</p>
          </div>
          <div className="glass-card p-6 rounded-2xl shadow-card-lg">
            <h3 className="text-xl font-semibold">Family Pack</h3>
            <p className="mt-2 text-white/75">Bigger harvest box, perfect for 4–5 members.</p>
          </div>
          <div className="glass-card p-6 rounded-2xl shadow-card-lg">
            <h3 className="text-xl font-semibold">AI Insights Free</h3>
            <p className="mt-2 text-white/75">Complimentary crop insights with every box.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
