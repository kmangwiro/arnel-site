"use client"

import Image from "next/image"
import {useState} from "react"
import {ChevronLeft, ChevronRight, Instagram} from "lucide-react"

const jerseyImages = [
    {
        src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-03-20%20at%201.27.51%20PM-ZgFJRZ9fFJ0O9rhkEFOAEj9smZbUHK.jpeg",
        alt: "GWERU 054 Jersey - White/Maroon",
    },
    {
        src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-03-20%20at%201.27.51%20PM-ZgFJRZ9fFJ0O9rhkEFOAEj9smZbUHK.jpeg",
        alt: "GWERU 054 Jersey - White/Maroon",
    },
    {
        src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-03-20%20at%201.37.46%20PM-HSCmEYtCiUbwEEvrlwneLXqhecKkt7.jpeg",
        alt: "GWERU 054 Jersey - Blue Edition",
    },
    {
        src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-03-20%20at%201.27.50%20PM-VfCDjhYRTIp8dmH3AQsd7cNx1MPpVR.jpeg",
        alt: "GWERU 054 Jersey - Official Launch",
    },
    {
        src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-03-20%20at%201.26.32%20PM-6poVLxFyXJlfCtKQHEyhUIRWNB0a76.jpeg",
        alt: "GWERU 054 Jersey - Heritage Edition",
    },
    {
        src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-03-20%20at%201.27.47%20PM-FO3ipwv3SgzJ1FgVRgZDOpuFnfMQF1.jpeg",
        alt: "Midlands Pride - Gweru Collective",
    },
]

export function FeaturedProduct() {
    const [currentImage, setCurrentImage] = useState(0)

    const nextImage = () => {
        setCurrentImage((prev) => (prev + 1) % jerseyImages.length)
    }

    const prevImage = () => {
        setCurrentImage((prev) => (prev - 1 + jerseyImages.length) % jerseyImages.length)
    }

    return (
        <section id="products" className="py-24 md:py-32 bg-muted/50">
            <div className="container mx-auto px-6">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <div
                        className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 px-4 py-1.5 rounded-full mb-6">
                        <span className="w-2 h-2 bg-primary rounded-full"/>
                        <span className="text-primary font-semibold tracking-wider text-xs uppercase">
              Now Available
            </span>
                    </div>
                    <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4 tracking-tight">
                        The GWERU 054 Jersey
                    </h2>
                    <p className="text-muted-foreground max-w-2xl mx-auto text-lg text-pretty">
                        A limited-edition jersey inspired by Gweru&apos;s City Midlands Zimbabwe identity, pride, and
                        culture.
                    </p>
                </div>

                <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                    {/* Image Gallery */}
                    <div className="relative">
                        <div
                            className="aspect-square relative rounded-3xl overflow-hidden bg-card shadow-2xl ring-1 ring-border/50">
                            <Image
                                src={jerseyImages[currentImage].src}
                                alt={jerseyImages[currentImage].alt}
                                fill
                                className="object-cover transition-all duration-500"
                                priority
                            />
                        </div>

                        {/* Navigation Arrows */}
                        <button
                            onClick={prevImage}
                            className="absolute left-4 top-1/2 -translate-y-1/2 bg-card/90 backdrop-blur-sm p-3 rounded-full hover:bg-card transition-all duration-200 shadow-lg hover:scale-105 border border-border"
                            aria-label="Previous image"
                        >
                            <ChevronLeft className="h-5 w-5 text-foreground"/>
                        </button>
                        <button
                            onClick={nextImage}
                            className="absolute right-4 top-1/2 -translate-y-1/2 bg-card/90 backdrop-blur-sm p-3 rounded-full hover:bg-card transition-all duration-200 shadow-lg hover:scale-105 border border-border"
                            aria-label="Next image"
                        >
                            <ChevronRight className="h-5 w-5 text-foreground"/>
                        </button>

                        {/* Dots Indicator */}
                        <div className="flex justify-center gap-2 mt-6">
                            {jerseyImages.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => setCurrentImage(index)}
                                    className={`h-2 rounded-full transition-all duration-300 ${
                                        index === currentImage ? "bg-primary w-8" : "bg-border w-2 hover:bg-muted-foreground/50"
                                    }`}
                                    aria-label={`Go to image ${index + 1}`}
                                />
                            ))}
                        </div>
                    </div>

                    {/* Product Details */}
                    <div className="space-y-8">
                        <div>
              <span
                  className="inline-flex items-center gap-1.5 bg-primary/10 text-primary px-4 py-1.5 rounded-full text-sm font-semibold mb-5">
                <span className="w-1.5 h-1.5 bg-primary rounded-full"/>
                Limited Edition
              </span>
                            <h3 className="text-2xl md:text-4xl font-bold text-foreground mb-5 tracking-tight">
                                GWERU 054 Jersey
                            </h3>
                            <p className="text-muted-foreground leading-relaxed text-lg text-pretty">
                                Created by Arnel Goboza as a bold tribute to Gweru, the 054 jersey blends city pride,
                                style, and modern identity into one standout piece. Featuring the iconic Midlands Hotel
                                and Clock Tower design, this jersey is a statement of cultural heritage.
                            </p>
                        </div>

                        <div className="space-y-4">
                            <div
                                className="flex items-center gap-4 p-3 rounded-xl bg-muted/50 hover:bg-muted transition-colors">
                                <div
                                    className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                                    <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24"
                                         stroke="currentColor" strokeWidth={2.5}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"/>
                                    </svg>
                                </div>
                                <span className="text-foreground font-medium">Premium quality fabric</span>
                            </div>
                            <div
                                className="flex items-center gap-4 p-3 rounded-xl bg-muted/50 hover:bg-muted transition-colors">
                                <div
                                    className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                                    <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24"
                                         stroke="currentColor" strokeWidth={2.5}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"/>
                                    </svg>
                                </div>
                                <span className="text-foreground font-medium">Authentic Gweru heritage design</span>
                            </div>
                            <div
                                className="flex items-center gap-4 p-3 rounded-xl bg-muted/50 hover:bg-muted transition-colors">
                                <div
                                    className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                                    <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24"
                                         stroke="currentColor" strokeWidth={2.5}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"/>
                                    </svg>
                                </div>
                                <span className="text-foreground font-medium">Available in multiple colorways</span>
                            </div>
                        </div>

                        {/* Order Section */}
                        <div className="bg-card rounded-2xl p-6 border border-border shadow-sm">
                            <h4 className="font-bold text-foreground mb-4 text-lg">Pre-Order Now</h4>

                            <a
                                href="https://wa.me/263785086336"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-3 bg-[#25D366] text-white px-6 py-4 rounded-xl font-semibold hover:bg-[#20BD5A] transition-all duration-200 w-full justify-center mb-3 shadow-md hover:shadow-lg hover:-translate-y-0.5"
                            >
                                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                                    <path
                                        d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                                </svg>
                                WhatsApp to Order: +263 785 086 336
                            </a>

                            <a
                                href="https://instagram.com/arnelgoboza"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-3 bg-gradient-to-r from-[#833AB4] via-[#FD1D1D] to-[#F77737] text-white px-6 py-4 rounded-xl font-semibold hover:opacity-90 transition-all duration-200 w-full justify-center shadow-md hover:shadow-lg hover:-translate-y-0.5"
                            >
                                <Instagram className="h-5 w-5"/>
                                Follow @arnelgoboza
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
