'use client'

import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/Button'

const services = [
  {
    id: 1,
    title: 'Precision Cutting',
    slug: 'precision-cutting',
    description: 'High-precision steel cutting services for your exact specifications using advanced CNC technology.',
    image: 'https://images.unsplash.com/photo-1565084888279-aca607ecce0f?w=800&h=600&fit=crop',
  },
  {
    id: 2,
    title: 'Sheet Forging',
    slug: 'sheet-forging',
    description: 'Expert sheet metal forging with state-of-the-art equipment for superior quality and durability.',
    image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=800&h=600&fit=crop',
  },
  {
    id: 3,
    title: 'Pipe Cores',
    slug: 'pipe-cores',
    description: 'Quality pipe cores manufactured to industry standards for various industrial applications.',
    image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800&h=600&fit=crop',
  },
  {
    id: 4,
    title: 'Coil Form',
    slug: 'coil-form',
    description: 'Custom coil forming solutions for various applications with precision and consistency.',
    image: 'https://images.unsplash.com/photo-1587293852726-70cdb56c2866?w=800&h=600&fit=crop',
  },
]

export function ServicesSection() {
  return (
    <section className="section bg-white">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="section-title">Our Services</h2>
          <p className="section-subtitle">
            Comprehensive steel and iron solutions tailored to your needs
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="card hover group"
            >
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-steel-900 mb-2">
                  {service.title}
                </h3>
                <p className="text-steel-600 mb-4">
                  {service.description}
                </p>
                <Link href={`/services/${service.slug}`}>
                  <Button variant="ghost" size="sm" className="group/btn">
                    Learn More
                    <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link href="/services">
            <Button variant="primary" size="lg">
              View All Services
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
