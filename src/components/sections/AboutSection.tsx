'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Award, Users, TrendingUp } from 'lucide-react'

export function AboutSection() {
  return (
    <section className="section bg-white">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="section-title text-left">About Us</h2>
            <div className="prose prose-lg max-w-none text-steel-600">
              <p>
                With decades of experience in the steel and iron industry, Siraj Iron Pvt. Ltd. has established itself as a trusted partner for quality products and reliable service.
              </p>
              <p>
                We specialize in precision cutting, sheet forging, pipe cores, and coil forming, serving clients across Bangladesh with state-of-the-art facilities and expert craftsmanship.
              </p>
              <p>
                Our commitment to quality, safety, and customer satisfaction has made us a leader in the industry, trusted by hundreds of satisfied clients.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 gap-6"
          >
            <div className="flex items-start space-x-4 p-6 bg-primary-50 rounded-lg">
              <div className="flex-shrink-0 w-12 h-12 bg-primary-600 rounded-lg flex items-center justify-center">
                <Award className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-steel-900 mb-2">Quality Assured</h3>
                <p className="text-steel-600">
                  ISO 9001:2015 certified with rigorous quality control processes
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4 p-6 bg-primary-50 rounded-lg">
              <div className="flex-shrink-0 w-12 h-12 bg-primary-600 rounded-lg flex items-center justify-center">
                <Users className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-steel-900 mb-2">Expert Team</h3>
                <p className="text-steel-600">
                  Highly skilled professionals with years of industry experience
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4 p-6 bg-primary-50 rounded-lg">
              <div className="flex-shrink-0 w-12 h-12 bg-primary-600 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-steel-900 mb-2">Continuous Growth</h3>
                <p className="text-steel-600">
                  Investing in technology and innovation to serve you better
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
