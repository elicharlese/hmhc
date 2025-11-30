"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      {/* Subtle gradient background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-red-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-amber-600/10 rounded-full blur-3xl"></div>
      </div>

      {/* Hero Section - adjusted padding for sticky nav */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6 py-20">
        <div className="max-w-3xl mx-auto text-center">
          <div className="mb-8 space-y-6">
            <p className="text-xs tracking-widest text-secondary uppercase font-semibold">Exclusive Access Only</p>
            <h1 className="text-6xl md:text-7xl font-bold text-foreground tracking-tight leading-tight">
              The He Man
              <br />
              Haters Club
            </h1>
            <p className="text-base text-muted-foreground font-light max-w-2xl mx-auto leading-relaxed">
              Where the most exclusive crypto community gathers. Solana-powered membership with curated experiences.
            </p>
          </div>

          {/* Feature Cards with proper glass effect */}
          <div className="grid md:grid-cols-3 gap-6 mb-12 mt-16">
            {[
              { icon: "🎭", title: "Exclusive", desc: "Members only access" },
              { icon: "🔐", title: "Secure", desc: "Solana blockchain verified" },
              { icon: "✨", title: "Premium", desc: "Curated experiences" },
            ].map((item, i) => (
              <div
                key={i}
                className="glass-effect rounded-lg p-6 border border-secondary/20 transition-smooth hover:shadow-luxury-hover group hover:border-secondary/40"
              >
                <div className="text-4xl mb-4 group-hover:scale-110 transition-smooth">{item.icon}</div>
                <h3 className="text-foreground font-semibold mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-12">
            <Link href="/products">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-white font-semibold px-8 transition-smooth shadow-luxury"
              >
                Explore Shop
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
            <Link href="/access">
              <Button
                variant="outline"
                size="lg"
                className="border border-secondary/30 text-foreground hover:bg-secondary/10 font-semibold px-8 transition-smooth bg-transparent"
              >
                Connect Wallet
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="relative z-10 border-t border-border px-6 py-8 text-center">
        <p className="text-muted-foreground text-sm">Exclusive crypto community. Solana powered.</p>
      </footer>
    </main>
  )
}
