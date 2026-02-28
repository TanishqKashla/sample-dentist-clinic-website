'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

export default function Gallery() {
  const galleryImages = [
    {
      id: 1,
      src: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=1168&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      alt: 'Modern dental clinic interior',
      category: 'Clinic',
    },
    {
      id: 2,
      src: 'https://images.unsplash.com/photo-1600170311833-c2cf5280ce49?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      alt: 'Advanced dental equipment',
      category: 'Equipment',
    },
    {
      id: 3,
      src: 'https://images.unsplash.com/photo-1609840113929-b130355987e1?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      alt: 'Smile transformation',
      category: 'Results',
    },
    {
      id: 4,
      src: 'https://clovedental.in/wp-content/uploads/2024/07/dental_clinic_delhi_optimized.png',
      alt: 'Relaxation area',
      category: 'Facility',
    },
    {
      id: 5,
      src: 'https://zenithdental.in/assets/images/pages/home.jpeg',
      alt: 'Treatment room',
      category: 'Clinic',
    },
    {
      id: 6,
      src: 'https://www.aestheticadentals.in/images/services/cosmetic-treatment.jpg',
      alt: 'Patient testimonial',
      category: 'Results',
    },
  ]

  return (
    <section id="gallery" className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
            Our <span className="text-primary">Gallery</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Explore our state-of-the-art facilities and smile transformations
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          {galleryImages.map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              viewport={{ once: true }}
              className="relative h-64 rounded-lg overflow-hidden group shadow-lg hover:shadow-2xl transition-shadow"
            >
              <div className="absolute inset-0 z-10 group-hover:from-primary/30 group-hover:to-secondary/30 transition-all" />
              <img
                src={`${image.src}`}
                alt={image.alt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all flex items-center justify-center z-20">
                <div className="text-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <p className="text-white font-semibold text-lg">{image.alt}</p>
                  <p className="text-white/80 text-sm mt-1">{image.category}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
