// app/page.tsx

import Hero from '@/components/Hero'
import Navbar from '@/components/Navbar'
import About from '@/components/About'
import Products from '@/components/Products'
import Offers from '@/components/Offers'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
export default function Home() {
  return (
    <>
      <Navbar /> 
      <Hero />
      <About />
      <Products />
      <Offers />
      <Contact />
      <Footer />
    </>
  )
}
