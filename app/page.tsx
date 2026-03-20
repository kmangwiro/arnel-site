import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { FeaturedProduct } from "@/components/featured-product"
import { ComingSoon } from "@/components/coming-soon"
import { About } from "@/components/about"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Hero />
      <FeaturedProduct />
      <ComingSoon />
      <About />
      <Footer />
    </main>
  )
}
