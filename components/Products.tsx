// components/Products.tsx
import Image from 'next/image'

const products = [
  {
    name: 'Organic Tomatoes',
    desc: 'Fresh, ripe, and naturally grown.',
    img: '/images/product-tomatoes.jpg'
  },
  {
    name: 'Baby Spinach',
    desc: 'Tender leaves, perfect for salads.',
    img: '/images/product-spinach.jpg'
  },
  {
    name: 'Basil Leaves',
    desc: 'Aromatic and full of flavor.',
    img: '/images/product-basil.jpg'
  }
]

export default function Products() {
  return (
    <section id="products" className="relative py-24 bg-[#f2f6f0]">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-display font-bold text-[#072018] text-center mb-12">
          Our Fresh Produce
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {products.map((p, idx) => (
            <div key={idx} className="glass-card rounded-2xl overflow-hidden shadow-card-lg">
              <div className="relative h-56">
                <Image src={p.img} alt={p.name} fill className="object-cover" />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold text-[#072018]">{p.name}</h3>
                <p className="text-gray-700 text-sm mt-2">{p.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
