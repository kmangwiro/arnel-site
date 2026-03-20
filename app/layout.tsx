import type { Metadata } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter'
});

const spaceGrotesk = Space_Grotesk({ 
  subsets: ["latin"],
  variable: '--font-space-grotesk'
});

export const metadata: Metadata = {
  title: 'Shine Hustle | Arnel Goboza',
  description: 'Crafting Culture. Building Legacy. Limited edition fashion and creative projects by Arnel Goboza.',
  generator: 'v0.app',
  icons: {
    icon: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/20240111_080742-b9JrBNIDspqeAXCTfehvc2xrA61dcb.png',
    apple: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/20240111_080742-b9JrBNIDspqeAXCTfehvc2xrA61dcb.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${spaceGrotesk.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
