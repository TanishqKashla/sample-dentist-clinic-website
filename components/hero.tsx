'use client'

import * as React from "react"
import { ArrowRight } from "lucide-react"
import Autoplay from "embla-carousel-autoplay"

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { Button } from "@/components/ui/button"

// JSON Structure for Carousel Data
const carouselData = [
  {
    order: 1,
    title: "Premium Dental Care You Can Trust",
    description: "Experience world-class dental treatments in a modern, comfortable, and hygienic environment designed for your complete peace of mind.",
    image: "/images/1.webp",
    label: "Book Appointment"
  },
  {
    order: 2,
    title: "Advanced Technology. Gentle Approach.",
    description: "From routine cleanings to advanced procedures, we combine cutting-edge dental technology with compassionate care.",
    image: "/images/2.jpg",
    label: "Our Services"
  },
  {
    order: 3,
    title: "Creating Confident, Beautiful Smiles",
    description: "Our experienced dental professionals are dedicated to restoring and enhancing your smile with precision and excellence.",
    image: "/images/3.jpg",
    label: "Meet Our Experts"
  }
]

const Hero = () => {
  const plugin = React.useRef(
    Autoplay({ delay: 4000, stopOnInteraction: false })
  )

  return (
    <section className="w-full relative bg-neutral-900 text-white">
      <Carousel
        plugins={[plugin.current]}
        className="w-full"
        onMouseEnter={plugin.current.stop}
        onMouseLeave={() => plugin.current.play()}
        opts={{
          loop: true,
        }}
      >
        <CarouselContent>
          {carouselData.map((slide) => (
            <CarouselItem key={slide.order} className="relative w-full">
              {/* Slide Container */}
              <div className="relative h-[600px] md:h-[700px] lg:h-[800px] w-full overflow-hidden flex items-center justify-center bg-neutral-800">
                {/* Image Placeholder / Actual Image */}
                {slide.image ? (
                  <img
                    src={slide.image}
                    alt={slide.title}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center bg-neutral-800 text-neutral-600">
                    <span className="text-xl font-medium tracking-widest uppercase">Image Placeholder - {slide.title}</span>
                  </div>
                )}

                {/* Gradient Overlay for Readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

                {/* Content */}
                <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 h-full flex flex-col justify-end pb-24 md:pb-32">
                  <div className="max-w-3xl space-y-6">
                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] animate-in fade-in slide-in-from-bottom-8 duration-700">
                      {slide.title}
                    </h1>
                    <p className="text-lg md:text-xl text-gray-300 font-light max-w-xl leading-relaxed animate-in fade-in slide-in-from-bottom-10 duration-700 delay-150">
                      {slide.description}
                    </p>
                    <div className="pt-6 animate-in fade-in slide-in-from-bottom-12 duration-700 delay-300">
                      <Button
                        size="lg"
                        className="bg-white text-black hover:bg-neutral-200 rounded-full px-8 py-6 text-lg font-medium transition-transform hover:scale-105"
                      >
                        {slide.label}
                        <ArrowRight className="ml-2 h-5 w-5" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>

        {/* Navigation Contols - Absolute positioned bottom right or center sides */}
        <div className="hidden md:flex absolute bottom-8 right-8 gap-2 z-20">
          <CarouselPrevious className="static translate-y-0 bg-white/10 hover:bg-white/20 border-white/20 text-white hover:text-white h-12 w-12 rounded-full backdrop-blur-sm transition-colors" />
          <CarouselNext className="static translate-y-0 bg-white/10 hover:bg-white/20 border-white/20 text-white hover:text-white h-12 w-12 rounded-full backdrop-blur-sm transition-colors" />
        </div>
      </Carousel>
    </section>
  )
}

export default Hero