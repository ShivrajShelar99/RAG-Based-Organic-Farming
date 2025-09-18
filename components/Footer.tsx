// components/Footer.tsx
export default function Footer() {
    return (
      <footer className="bg-dark text-white py-8">
        <div className="container mx-auto px-4 grid md:grid-cols-3 gap-6">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-green-500 flex items-center justify-center font-bold">V</div>
              <div>
                <div className="font-semibold">VerdantMind</div>
                <div className="text-sm text-gray-300">AI-empowered organic farm</div>
              </div>
            </div>
            <p className="text-gray-400 text-sm">Committed to sustainable farming, local produce and farm intelligence for a healthier world.</p>
          </div>
  
          <div>
            <h4 className="font-semibold mb-3">Quick links</h4>
            <ul className="text-sm text-gray-300 space-y-2">
              <li><a href="#about">About</a></li>
              <li><a href="#products">Products</a></li>
              <li><a href="#offers">Offers</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
  
          <div>
            <h4 className="font-semibold mb-3">Contact</h4>
            <div className="text-sm text-gray-300 space-y-1">
              <div>123 Farm Road, Green Valley</div>
              <div>(555) 123-4567</div>
              <div>info@verdantmind.example</div>
            </div>
          </div>
        </div>
  
        <div className="mt-6 border-t border-white/10 pt-4 text-center text-gray-400 text-sm">
          © {new Date().getFullYear()} VerdantMind. All rights reserved.
        </div>
      </footer>
    )
  }
  