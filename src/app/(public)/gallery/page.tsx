'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import Lightbox from 'react-image-lightbox'
import 'react-image-lightbox/style.css'

const categories = ['All', 'Factory', 'Products', 'Team', 'Events']

const galleryImages = [
  {
    id: 1,
    src: 'https://images.unsplash.com/photo-1565084888279-aca607ecce0f?w=800&h=600&fit=crop',
    category: 'Factory',
    title: 'Manufacturing Facility',
  },
  {
    id: 2,
    src: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=800&h=600&fit=crop',
    category: 'Factory',
    title: 'Production Line',
  },
  {
    id: 3,
    src: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800&h=600&fit=crop',
    category: 'Products',
    title: 'Steel Pipes',
  },
  {
    id: 4,
    src: 'https://images.unsplash.com/photo-1587293852726-70cdb56c2866?w=800&h=600&fit=crop',
    category: 'Products',
    title: 'Steel Coils',
  },
  {
    id: 5,
    src: 'https://images.unsplash.com/photo-1558769132-cb1aea1f9eb0?w=800&h=600&fit=crop',
    category: 'Factory',
    title: 'Workshop',
  },
  {
    id: 6,
    src: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop',
    category: 'Events',
    title: 'Company Event',
  },
]

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [photoIndex, setPhotoIndex] = useState(0)
  const [isOpen, setIsOpen] = useState(false)

  const filteredImages = selectedCategory === 'All'
    ? galleryImages
    : galleryImages.filter(img => img.category === selectedCategory)

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-steel-900 text-white py-20">
        <div className="container">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Gallery</h1>
          <p className="text-xl text-steel-300">
            Explore our facility, products, and team through our photo gallery
          </p>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="section bg-white">
        <div className="container">
          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 justify-center mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-medium transition-colors ${
                  selectedCategory === category
                    ? 'bg-primary-600 text-white'
                    : 'bg-steel-100 text-steel-700 hover:bg-steel-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredImages.map((image, index) => (
              <motion.div
                key={image.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                className="relative aspect-square cursor-pointer group overflow-hidden rounded-lg"
                onClick={() => {
                  setPhotoIndex(index)
                  setIsOpen(true)
                }}
              >
                <Image
                  src={image.src}
                  alt={image.title}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-opacity flex items-center justify-center">
                  <p className="text-white font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                    {image.title}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {isOpen && (
        <Lightbox
          mainSrc={filteredImages[photoIndex].src}
          nextSrc={filteredImages[(photoIndex + 1) % filteredImages.length].src}
          prevSrc={filteredImages[(photoIndex + filteredImages.length - 1) % filteredImages.length].src}
          onCloseRequest={() => setIsOpen(false)}
          onMovePrevRequest={() =>
            setPhotoIndex((photoIndex + filteredImages.length - 1) % filteredImages.length)
          }
          onMoveNextRequest={() =>
            setPhotoIndex((photoIndex + 1) % filteredImages.length)
          }
          imageTitle={filteredImages[photoIndex].title}
          imageCaption={filteredImages[photoIndex].category}
        />
      )}
    </div>
  )
}
