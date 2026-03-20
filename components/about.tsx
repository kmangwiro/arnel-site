import Image from "next/image"

export function About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-muted/50">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div className="relative order-2 lg:order-1">
            <div className="aspect-[3/4] relative rounded-3xl overflow-hidden shadow-2xl ring-1 ring-border/50">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-03-20%20at%201.28.35%20PM-MAwJ9rvO0u0yIlz0BTQTLNZCACile9.jpeg"
                alt="Arnel Goboza"
                fill
                className="object-cover object-top"
              />
            </div>
            {/* Decorative Elements */}
            <div className="absolute -bottom-6 -right-6 w-40 h-40 bg-primary/10 rounded-3xl -z-10" />
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-primary/5 rounded-2xl -z-10" />
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2 space-y-6">
            <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 px-4 py-1.5 rounded-full">
              <span className="w-2 h-2 bg-primary rounded-full" />
              <span className="text-primary font-semibold tracking-wider text-xs uppercase">The Visionary</span>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight tracking-tight">
              Arnel Goboza
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed text-lg">
              <p className="text-pretty">
                Arnel Goboza is a Zimbabwean creative entrepreneur and brand visionary dedicated to 
                building impactful ideas at the intersection of culture, media, fashion, and digital influence.
              </p>
              <p className="text-pretty">
                With a strong passion for storytelling and a sharp instinct for branding, he creates 
                projects that are bold, modern, and built to resonate. His work reflects more than 
                creativity — it reflects purpose.
              </p>
              <p className="text-pretty">
                From producing media platforms like The Receipts to developing fashion-led concepts 
                and promotional campaigns, Arnel is focused on creating brands and experiences that 
                inspire attention, spark connection, and carry lasting relevance.
              </p>
            </div>

            {/* Quote */}
            <blockquote className="border-l-4 border-primary pl-6 py-4 bg-primary/5 rounded-r-xl">
              <p className="text-xl md:text-2xl font-bold text-foreground">
                &ldquo;Crafting Culture. Building Legacy.&rdquo;
              </p>
            </blockquote>

            {/* Values */}
            <div className="flex flex-wrap gap-3 pt-4">
              <span className="bg-primary text-primary-foreground px-5 py-2.5 rounded-full text-sm font-semibold shadow-md">
                Vision
              </span>
              <span className="bg-primary text-primary-foreground px-5 py-2.5 rounded-full text-sm font-semibold shadow-md">
                Identity
              </span>
              <span className="bg-primary text-primary-foreground px-5 py-2.5 rounded-full text-sm font-semibold shadow-md">
                Legacy
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
