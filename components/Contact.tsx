// components/Contact.tsx
export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-[#f2f6f0]">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-display font-bold text-[#072018] mb-6">Get in Touch</h2>
        <p className="text-gray-700 max-w-xl mx-auto mb-8">
          Have questions about our produce, subscriptions, or AI-powered agronomy solutions? 
          Drop us a message, and we’ll get back to you within 24 hours.
        </p>

        <form className="max-w-xl mx-auto glass-card p-8 rounded-3xl shadow-card-lg flex flex-col gap-4">
          <input
            type="text"
            placeholder="Your Name"
            className="rounded-lg border border-gray-300 px-4 py-3 focus:outline-none"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="rounded-lg border border-gray-300 px-4 py-3 focus:outline-none"
          />
          <textarea
            rows={4}
            placeholder="Your Message"
            className="rounded-lg border border-gray-300 px-4 py-3 focus:outline-none"
          />
          <button
            type="submit"
            className="btn-cta bg-[#072018] text-white rounded-full py-3 px-6 font-medium"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  )
}
