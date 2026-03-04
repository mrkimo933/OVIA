"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { Leaf, Flower2, Globe } from "lucide-react"

export function CTABanner() {
  const [isVisible, setIsVisible] = useState(false)
  const bannerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (bannerRef.current) {
      observer.observe(bannerRef.current)
    }

    return () => {
      if (bannerRef.current) {
        observer.unobserve(bannerRef.current)
      }
    }
  }, [])

  return (
    <section className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div
          ref={bannerRef}
          className={`rounded-3xl p-12 md:p-16 flex flex-col justify-center relative overflow-hidden min-h-[400px] bg-card transition-all duration-700 ease-out boty-shadow ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
            }`}
        >

          <div className="relative z-10 text-left max-w-2xl">
            <h3 className="text-4xl md:text-5xl text-foreground font-serif mb-4 lg:text-5xl">
              100% Natural
            </h3>
            <h3 className="text-3xl md:text-4xl lg:text-5xl text-foreground/70 font-serif mb-8">
              100% You
            </h3>

            <div className="flex flex-col items-start gap-4">
              <div className="flex items-center gap-3 text-foreground/90">
                <Leaf className="w-5 h-5 flex-shrink-0" strokeWidth={1.5} />
                <span className="text-base font-medium">No Harsh Chemicals</span>
              </div>
              <div className="flex items-center gap-3 text-foreground/90">
                <Flower2 className="w-5 h-5 flex-shrink-0" strokeWidth={1.5} />
                <span className="text-base font-medium">Plant-Based Goodness</span>
              </div>
              <div className="flex items-center gap-3 text-foreground/90">
                <Globe className="w-5 h-5 flex-shrink-0" strokeWidth={1.5} />
                <span className="text-base font-medium">Ethically Sourced</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
