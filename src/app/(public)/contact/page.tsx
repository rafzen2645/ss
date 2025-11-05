import { Metadata } from 'next'
import { ContactSection } from '@/components/sections/ContactSection'

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Get in touch with Siraj Iron Pvt. Ltd. for inquiries about our steel and iron products and services.',
}

export default function ContactPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-steel-900 text-white py-20">
        <div className="container">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact Us</h1>
          <p className="text-xl text-steel-300 max-w-3xl">
            We're here to help. Reach out to us for any inquiries or questions about our services.
          </p>
        </div>
      </section>

      {/* Contact Form Section */}
      <ContactSection />
    </div>
  )
}
