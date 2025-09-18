// components/ProductsGrid.tsx
'use client'
import { useEffect, useState } from 'react'
import ProductCard from './ProductCard'

type Product = { id: number, title: string, description?: string, price?: number }

export default function ProductsGrid() {
  const [products, setProducts] = useState<Product[] | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let mounted = true
    fetch('/api/products')
      .then(res => res.json())
      .then(data => {
        if (!mounted) return
        setProducts(data)
      })
      .catch(() => setProducts([]))
      .finally(() => mounted && setLoading(false))

    return () => { mounted = false }
  }, [])

  if (loading) return <div className="py-12 text-center">Loading products...</div>
  if (!products || products.length === 0) return <div className="py-12 text-center">No products yet</div>

  return (
    <section id="products" className="container mx-auto px-4 py-16">
      <div className="text-center mb-10">
        <h3 className="text-3xl font-display font-semibold">Our Organic Products</h3>
        <p className="text-gray-500 mt-2">Fresh from our farm to your table</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
    </section>
  )
}
