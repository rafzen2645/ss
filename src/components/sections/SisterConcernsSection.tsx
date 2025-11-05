'use client'

import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'

const sisterConcerns = [
  {
    id: 1,
    name: 'Monowara Textiles',
    slug: 'monowara-textiles',
    description: 'Premium textile manufacturing and export services with a focus on quality and sustainability.',
    image: 'https://images.unsplash.com/photo-1558769132-cb1aea1f9eb0?w=800&h=600&fit=crop',
  },
  {
    id: 2,
    name: 'Everlucky Pvt Ltd',
    slug: 'everlucky',
    description: 'Diversified business solutions in import-export and trading of industrial goods.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop',
  },
  {
    id: 3,
    name: 'Siraj Shipping',
    slug: 'siraj-shipping',
    description: 'Comprehensive shipping and logistics services for domestic and international freight.',
    image: 'https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?w=800&h=600&fit=crop',
  },
  {
    id: 4,
    name: 'Mahi Trading',
    slug: 'mahi-trading',
    description: 'Trading and distribution of quality construction materials and industrial supplies.',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=600&fit=crop',
  },
]

export function SisterConcernsSection() {
  return (
    <section className="section bg-steel-50">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="section-title">Sister Concerns</h2>
          <p className="section-subtitle">
            Part of a diverse group of companies serving multiple industries
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {sisterConcerns.map((concern, index) => (
            <motion.div
              key={concern.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Link href={`/sister-concerns/${concern.slug}`}>
                <div className="card hover group">
                  <div className="grid md:grid-cols-5 gap-6">
                    <div className="md:col-span-2 relative h-48 md:h-auto">
                      <Image
                        src={concern.image}
                        alt={concern.name}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                    </div>
                    <div className="md:col-span-3 p-6">
                      <h3 className="text-2xl font-semibold text-steel-900 mb-3 flex items-center">
                        {concern.name}
                        <ExternalLink className="ml-2 w-5 h-5 text-primary-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </h3>
                      <p className="text-steel-600">
                        {concern.description}
                      </p>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
