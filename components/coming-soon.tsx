"use client"

import { Lock, Bell } from "lucide-react"
import { useState } from "react"

const upcomingProducts = [
  {
    title: "Streetwear Collection",
    category: "Fashion",
    description: "Bold urban styles rooted in Zimbabwean culture",
  },
  {
    title: "The Receipts Merch",
    category: "Media",
    description: "Official merchandise from the media platform",
  },
  {
    title: "Heritage Caps",
    category: "Accessories",
    description: "Premium headwear celebrating African identity",
  },
]

export function ComingSoon() {
  const [notifyEmail, setNotifyEmail] = useState("")
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (notifyEmail) {
      setIsSubmitted(true)
      setNotifyEmail("")
    }
  }

  return (
    <section id="coming-soon" className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 px-4 py-1.5 rounded-full mb-6">
            <Lock className="h-4 w-4 text-primary" />
            <span className="text-primary font-semibold tracking-wider text-xs uppercase">Coming Soon</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4 tracking-tight">
            Dropping Next
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg text-pretty">
            More culture. More style. More legacy. Get notified when new products drop.
          </p>
        </div>

        {/* Locked Product Cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 mb-16">
          {upcomingProducts.map((product, index) => (
            <div
              key={index}
              className="group relative bg-card rounded-3xl overflow-hidden border border-border shadow-sm hover:shadow-md transition-all duration-300"
            >
              {/* Blurred Placeholder */}
              <div className="aspect-[4/3] relative">
                <div 
                  className="absolute inset-0 bg-gradient-to-br from-primary/10 via-muted to-primary/5"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M50 0L100 50L50 100L0 50Z' fill='%23000000' fill-opacity='0.03'/%3E%3C/svg%3E")`,
                    backgroundSize: '40px 40px',
                  }}
                />
                
                {/* Lock Overlay */}
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-card/80 backdrop-blur-sm">
                  <div className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-primary/20 transition-all duration-300">
                    <Lock className="h-9 w-9 text-primary" />
                  </div>
                  <span className="text-xs font-semibold text-primary uppercase tracking-wider bg-primary/10 px-3 py-1 rounded-full">
                    {product.category}
                  </span>
                </div>
              </div>

              {/* Product Info */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-foreground mb-2">
                  {product.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {product.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Notify Form */}
        <div className="max-w-lg mx-auto">
          <div className="bg-card border border-border rounded-2xl p-6 md:p-8 shadow-sm">
            <h3 className="text-lg font-bold text-foreground text-center mb-2">Stay in the Loop</h3>
            <p className="text-sm text-muted-foreground text-center mb-6">Be the first to know when new drops go live.</p>
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Bell className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={notifyEmail}
                  onChange={(e) => setNotifyEmail(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-muted border border-border rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                  required
                />
              </div>
              <button
                type="submit"
                className="bg-primary text-primary-foreground px-8 py-4 rounded-xl font-semibold hover:bg-primary/90 transition-all duration-200 whitespace-nowrap shadow-md hover:shadow-lg hover:-translate-y-0.5"
              >
                {isSubmitted ? "Subscribed!" : "Get Notified"}
              </button>
            </form>
            {isSubmitted && (
              <p className="text-center text-sm text-primary font-medium mt-4">
                You&apos;ll be the first to know when we drop!
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
