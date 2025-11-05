import { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/Button'

export const metadata: Metadata = {
  title: 'Services',
  description: 'Comprehensive steel and iron solutions including precision cutting, sheet forging, pipe cores, and coil forming.',
}

const services = [
  {
    id: 1,
    title: 'Precision Cutting',
    slug: 'precision-cutting',
    description: 'High-precision steel cutting services for your exact specifications using advanced CNC technology.',
    image: 'https://images.unsplash.com/photo-1565084888279-aca607ecce0f?w=800&h=600&fit=crop',
    features: [
      'CNC precision cutting',
      'Multiple steel types',
      'Custom specifications',
      'Fast turnaround',
    ],
  },
  {
    id: 2,
    title: 'Sheet Forging',
    slug: 'sheet-forging',
    description: 'Expert sheet metal forging with state-of-the-art equipment for superior quality and durability.',
    image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=800&h=600&fit=crop',
    features: [
      'Advanced forging equipment',
      'Quality assurance',
      'Custom designs',
      'Various thicknesses',
    ],
  },
  {
    id: 3,
    title: 'Pipe Cores',
    slug: 'pipe-cores',
    description: 'Quality pipe cores manufactured to industry standards for various industrial applications.',
    image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800&h=600&fit=crop',
    features: [
      'Industry standard compliance',
      'Multiple sizes available',
      'Durable construction',
      'Bulk orders accepted',
    ],
  },
  {
    id: 4,
    title: 'Coil Form',
    slug: 'coil-form',
    description: 'Custom coil forming solutions for various applications with precision and consistency.',
    image: 'https://images.unsplash.com/photo-1587293852726-70cdb56c2866?w=800&h=600&fit=crop',
    features: [
      'Custom specifications',
      'Precision forming',
      'Quality control',
      'Timely delivery',
    ],
  },
]

export default function ServicesPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-steel-900 text-white py-20">
        <div className="container">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Services</h1>
          <p className="text-xl text-steel-300 max-w-3xl">
            Comprehensive steel and iron solutions tailored to your specific needs
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section bg-white">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service) => (
              <div key={service.id} className="card hover">
                <div className="relative h-64">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <h2 className="text-2xl font-bold text-steel-900 mb-3">
                    {service.title}
                  </h2>
                  <p className="text-steel-600 mb-4">
                    {service.description}
                  </p>
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, index) => (
                      <li key={index} className="flex items-center text-steel-700">
                        <span className="w-2 h-2 bg-primary-600 rounded-full mr-3"></span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link href={`/services/${service.slug}`}>
                    <Button variant="primary" className="group">
                      Learn More
                      <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section bg-primary-600 text-white">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Contact us today to discuss your requirements and get a detailed quote
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/quote">
              <Button variant="secondary" size="lg">
                Request a Quote
              </Button>
            </Link>
            <Link href="/contact">
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-primary-600">
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
