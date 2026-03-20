"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { Menu, X } from "lucide-react"

export function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-card/95 backdrop-blur-md border-b border-border shadow-sm">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/20240111_080742-b9JrBNIDspqeAXCTfehvc2xrA61dcb.png"
              alt="GOBOZA Logo"
              width={100}
              height={36}
              className="h-8 md:h-9 w-auto"
              priority
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="#products" className="text-sm font-medium text-foreground/70 hover:text-primary transition-colors">
              Products
            </Link>
            <Link href="#coming-soon" className="text-sm font-medium text-foreground/70 hover:text-primary transition-colors">
              Coming Soon
            </Link>
            <Link href="#about" className="text-sm font-medium text-foreground/70 hover:text-primary transition-colors">
              About
            </Link>
            <Link href="#contact" className="text-sm font-medium text-foreground/70 hover:text-primary transition-colors">
              Contact
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-foreground"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <nav className="md:hidden pt-4 pb-2 flex flex-col gap-4 border-t border-border mt-4">
            <Link 
              href="#products" 
              className="text-sm font-medium text-foreground/70 hover:text-primary transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Products
            </Link>
            <Link 
              href="#coming-soon" 
              className="text-sm font-medium text-foreground/70 hover:text-primary transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Coming Soon
            </Link>
            <Link 
              href="#about" 
              className="text-sm font-medium text-foreground/70 hover:text-primary transition-colors"
              onClick={() => setIsOpen(false)}
            >
              About
            </Link>
            <Link 
              href="#contact" 
              className="text-sm font-medium text-foreground/70 hover:text-primary transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Contact
            </Link>
          </nav>
        )}
      </div>
    </header>
  )
}
