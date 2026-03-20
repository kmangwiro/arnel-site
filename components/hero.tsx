"use client"

import Image from "next/image"
import { ArrowDown } from "lucide-react"

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 pb-12 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-03-20%20at%201.26.32%20PM-6poVLxFyXJlfCtKQHEyhUIRWNB0a76.jpeg"
          alt="GWERU 054 Jersey Background"
          fill
          className="object-cover scale-105"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background/85 to-background/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/50" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          {/* Left Content */}
          <div className="flex-1 text-center lg:text-left">
            {/* Tagline */}
            <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 px-4 py-1.5 rounded-full mb-6">
              <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
              <span className="text-primary font-semibold tracking-wider text-xs uppercase">
                Shine Hustle
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-foreground mb-6 leading-[1.1] tracking-tight">
              Crafting Culture.
              <br />
              <span className="text-primary">Building Legacy.</span>
            </h1>

            {/* Description */}
            <p className="text-lg md:text-xl text-muted-foreground max-w-xl mb-10 leading-relaxed text-pretty">
              Limited edition fashion and creative projects that blend culture, identity, and modern style. 
              By Arnel Goboza.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a
                href="#products"
                className="group inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-full font-semibold hover:bg-primary/90 transition-all duration-300 shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-0.5"
              >
                Explore Collection
                <ArrowDown className="h-4 w-4 group-hover:translate-y-1 transition-transform" />
              </a>
              <a
                href="#about"
                className="inline-flex items-center justify-center gap-2 bg-card border border-border text-foreground px-8 py-4 rounded-full font-semibold hover:bg-muted transition-all duration-300"
              >
                Meet The Visionary
              </a>
            </div>
          </div>

          {/* Right Image */}
          <div className="flex-1 relative">
            <div className="relative w-full max-w-lg mx-auto">
              {/* Decorative elements */}
              <div className="absolute -inset-8 bg-primary/5 rounded-[3rem] blur-3xl" />
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/20 rounded-full blur-2xl" />
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-primary/15 rounded-full blur-2xl" />
              
              {/* Main Image */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl ring-1 ring-border/50">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-03-20%20at%201.27.51%20PM-ZgFJRZ9fFJ0O9rhkEFOAEj9smZbUHK.jpeg"
                  alt="GWERU 054 Jersey"
                  width={500}
                  height={600}
                  className="relative object-contain w-full"
                  priority
                />
              </div>

              {/* Floating badge */}
              <div className="absolute -bottom-2 -right-2 md:bottom-4 md:right-4 bg-card border border-border rounded-2xl p-4 shadow-lg">
                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Limited Edition</p>
                <p className="text-lg font-bold text-foreground">GWERU 054</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2">
        <a href="#products" className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
          <span className="text-xs tracking-wider uppercase">Scroll</span>
          <ArrowDown className="h-5 w-5 animate-bounce" />
        </a>
      </div>
    </section>
  )
}
