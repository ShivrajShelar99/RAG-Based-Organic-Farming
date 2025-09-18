// components/Testimonials.tsx
export default function Testimonials() {
    const items = [
      { name: 'Sarah Johnson', role: 'Regular Customer', text: "The vegetables are the freshest I've ever had!" },
      { name: 'Michael Chen', role: 'Subscriber', text: "I love the subscription boxes and the farm's transparency." },
      { name: 'Emily Rodriguez', role: 'Family Pack', text: "Our family loves the weekly surprises and recipes." }
    ]
  
    return (
      <section className="py-12 bg-primary text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-6">
            <h3 className="text-2xl font-display font-semibold">What Our Customers Say</h3>
          </div>
  
          <div className="grid md:grid-cols-3 gap-6">
            {items.map((t, i) => (
              <div key={i} className="bg-white/10 rounded-lg p-6 shadow">
                <p className="text-sm leading-relaxed">“{t.text}”</p>
                <div className="mt-4">
                  <div className="font-semibold">{t.name}</div>
                  <div className="text-sm opacity-80">{t.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    )
  }
  