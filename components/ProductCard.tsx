// components/ProductCard.tsx
import Image from 'next/image'

type Product = {
  id: number
  title: string
  description?: string
  price?: number
}

export default function ProductCard({ product }: { product: Product }) {
  return (
    <article className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition group">
      <div className="relative h-44 bg-gradient-to-br from-green-50 to-white">
        <Image
          src={`/images/vegetable${(product.id % 4) + 1}.jpg`}
          alt={product.title}
          fill
          className="object-cover object-center"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition"></div>
      </div>

      <div className="p-5">
        <h3 className="font-semibold text-lg">{product.title}</h3>
        <p className="text-sm text-gray-500 mt-2 line-clamp-2">{product.description || 'Organic, seasonal and farm-fresh.'}</p>

        <div className="mt-4 flex items-center justify-between">
          <div>
            <div className="text-sm text-gray-400">From</div>
            <div className="text-lg font-bold text-primary">${(product.price ?? 6.99).toFixed(2)}</div>
          </div>
          <button className="px-4 py-2 bg-primary text-white rounded-md shadow hover:scale-105 transition">Add</button>
        </div>
      </div>
    </article>
  )
}
