'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Award, Leaf, FlaskConical } from 'lucide-react'

const excellenceItems = [
  {
    icon: Award,
    title: 'ISO 9001:2015 Certified',
    description: 'Internationally recognized quality management system certification',
  },
  {
    icon: Leaf,
    title: 'Eco-Friendly Practices',
    description: 'Committed to sustainable and environmentally responsible operations',
  },
  {
    icon: FlaskConical,
    title: 'Advanced Testing Facilities',
    description: 'State-of-the-art equipment for quality assurance and product testing',
  },
]

export function ExcellenceSection() {
  return (
    <section className="section bg-steel-50">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="section-title">Siraj Iron Excellence</h2>
          <p className="section-subtitle">
            Our commitment to quality, sustainability, and innovation
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {excellenceItems.map((item, index) => {
            const Icon = item.icon
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center p-8 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 text-primary-600 rounded-full mb-4">
                  <Icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-semibold text-steel-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-steel-600">
                  {item.description}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
