"use client"

import Link from "next/link"
import { useCart } from "@/contexts/cart-context"
import { Button } from "@/components/ui/button"
import { ShoppingBag, Heart } from "lucide-react"
import { useState, useEffect } from "react"

export function Navbar() {
  const { items } = useCart()
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  const cartCount = isMounted ? items.reduce((total, item) => total + item.quantity, 0) : 0

  return (
    <nav className="sticky top-0 z-50 border-b border-border backdrop-blur-md bg-background/95 shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <Link href="/" className="text-xl font-bold tracking-tight text-white hover:text-secondary transition-smooth">
          HE MAN HATERS
        </Link>
        <div className="flex gap-6 items-center">
          <Link href="/products" className="text-sm text-muted-foreground hover:text-foreground transition-smooth">
            Shop
          </Link>
          <Link
            href="/favorites"
            className="text-sm text-muted-foreground hover:text-foreground transition-smooth flex items-center gap-1"
          >
            <Heart className="w-4 h-4" />
            Favorites
          </Link>
          <Link href="/cart" className="relative">
            <Button
              variant="outline"
              size="sm"
              className="border border-border text-foreground hover:bg-accent/10 bg-transparent transition-smooth relative"
            >
              <ShoppingBag className="w-4 h-4" />
              Cart
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-primary text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              )}
            </Button>
          </Link>
          <Link href="/access">
            <Button size="sm" className="bg-primary hover:bg-primary/90 text-white transition-smooth">
              Access
            </Button>
          </Link>
        </div>
      </div>
    </nav>
  )
}
