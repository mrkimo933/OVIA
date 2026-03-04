"use client"

import React, { useState } from "react"
import Image from "next/image"

export function Newsletter() {
  const [email, setEmail] = useState("")
  const [isSubscribed, setIsSubscribed] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setIsSubscribed(true)
      setEmail("")
    }
  }

  return (
    <section className="pb-24 bg-background pt-8 md:pt-4">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="rounded-[32px] overflow-hidden relative w-full" style={{ backgroundColor: '#48513E' }}>
          <div className="flex flex-col md:flex-row items-stretch justify-between min-h-[460px]">

            {/* Left Content */}
            <div className="flex-1 p-12 md:p-16 lg:px-20 lg:py-24 z-10 w-full flex flex-col justify-center">
              <h2 className="leading-tight text-white mb-6 font-medium">
                <span className="block text-5xl md:text-6xl lg:text-[64px] mb-2 font-serif text-white">Stay Updated,</span>
                <span className="block text-5xl md:text-6xl lg:text-[64px] font-serif italic" style={{ color: '#BAC4AC' }}>Stay Radiant</span>
              </h2>

              <p className="text-lg md:text-xl md:leading-relaxed mb-12 max-w-sm font-light text-white/90">
                Be the first to know about new products, offers, and skincare tips.
              </p>

              {isSubscribed ? (
                <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-full px-8 py-4 w-fit">
                  <span className="text-white">Welcome to the Boty family!</span>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-row max-w-sm bg-white rounded-full p-1.5 h-[62px] shadow-lg w-full">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your Email"
                    className="flex-1 bg-transparent px-6 text-[#48513E] placeholder:text-[#8D9681] text-[15px] focus:outline-none w-full border-none"
                    required
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center text-white px-8 h-full rounded-full transition-colors text-[15px] font-medium whitespace-nowrap"
                    style={{ backgroundColor: '#778465' }}
                  >
                    Subscribe
                  </button>
                </form>
              )}
            </div>

            {/* Right Image Container */}
            <div className="flex-1 relative w-full h-[400px] md:h-auto overflow-hidden pointer-events-none flex items-center justify-center">
              <div className="relative w-full h-full translate-y-6 md:translate-y-0 md:translate-x-12">

                {/* Right Leaf */}
                <div className="absolute top-1/2 left-1/2 w-[300px] h-[580px] md:w-[400px] md:h-[800px] z-0" style={{ transform: 'translate(-25%, -55%) rotate(22deg)' }}>
                  <Image
                    src="https://framerusercontent.com/images/51e9kGMQvtvIcZEQUda1STNUks.webp"
                    alt="Right Leaf"
                    fill
                    className="object-contain"
                    priority
                  />
                </div>

                {/* Left Leaf */}
                <div className="absolute top-1/2 left-1/2 w-[240px] h-[460px] md:w-[320px] md:h-[600px] z-0" style={{ transform: 'translate(-80%, -50%) rotate(-29deg)' }}>
                  <Image
                    src="https://framerusercontent.com/images/r5OUYIwpZUeIh5LNk3XDju6XzU.webp"
                    alt="Left Leaf"
                    fill
                    className="object-contain"
                    priority
                  />
                </div>

                {/* Bottle */}
                <div className="absolute top-1/2 left-1/2 w-[160px] h-[400px] md:w-[220px] md:h-[550px] z-10" style={{ transform: 'translate(-50%, -46%)' }}>
                  <Image
                    src="https://framerusercontent.com/images/kgUNYolMVd4DrZKxkAYYHJgc.webp"
                    alt="Bottle"
                    fill
                    className="object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.3)]"
                    priority
                  />
                </div>

              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}
