"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ShoppingBag, Heart, ArrowLeft } from "lucide-react"
import { useCart } from "@/contexts/cart-context"
import { useFavorites } from "@/contexts/favorites-context"
import { useState } from "react"

const allProducts = [
  {
    id: "1",
    name: "Exclusive Club Membership NFT",
    price: 299,
    description: "Lifetime access to exclusive events and perks",
    image: "🎫",
  },
  {
    id: "2",
    name: "Premium Solana Token Bundle",
    price: 199,
    description: "Curated selection of premium Solana tokens",
    image: "🪙",
  },
  {
    id: "3",
    name: "VIP Experience Pass",
    price: 149,
    description: "Access to private concerts and networking events",
    image: "🎭",
  },
  {
    id: "4",
    name: "Limited Edition Merchandise",
    price: 89,
    description: "Exclusive club branded apparel and accessories",
    image: "👕",
  },
  {
    id: "5",
    name: "Crypto Portfolio Advisory",
    price: 399,
    description: "1-on-1 consultation with crypto experts",
    image: "📊",
  },
  {
    id: "6",
    name: "Founding Member Badge",
    price: 499,
    description: "Permanent founding member status and benefits",
    image: "🏅",
  },
]

export default function Favorites() {
  const { addToCart } = useCart()
  const { favorites, toggleFavorite } = useFavorites()
  const [addedToCart, setAddedToCart] = useState<string | null>(null)

  const favoriteProducts = allProducts.filter((p) => favorites.includes(p.id))

  const handleAddToCart = (product: (typeof allProducts)[0]) => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: 1,
      image: product.image,
    })
    setAddedToCart(product.id)
    setTimeout(() => setAddedToCart(null), 2000)
  }

  return (
    <main className="min-h-screen bg-background">
      {/* Background effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-red-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-amber-600/10 rounded-full blur-3xl"></div>
      </div>

      {/* Navigation */}
      <nav className="relative z-10 border-b border-border backdrop-blur-md bg-background/80">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2 text-foreground hover:text-secondary transition-smooth">
            <ArrowLeft className="w-4 h-4" />
            <span className="text-lg font-bold tracking-tight">Favorites</span>
          </Link>
          <Link href="/cart">
            <Button
              variant="outline"
              size="sm"
              className="border border-border text-foreground hover:bg-accent/10 bg-transparent"
            >
              <ShoppingBag className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </nav>

      {/* Favorites Section */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-16">
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Your Favorites</h1>
          <p className="text-muted-foreground">
            {favoriteProducts.length === 0 ? "No favorites yet" : `${favoriteProducts.length} items saved`}
          </p>
        </div>

        {favoriteProducts.length === 0 ? (
          <div className="glass-effect rounded-xl border border-secondary/20 p-12 text-center">
            <Heart className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
            <p className="text-muted-foreground mb-6">You haven't added any favorites yet</p>
            <Link href="/products">
              <Button className="bg-primary hover:bg-primary/90 text-white">Browse Products</Button>
            </Link>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {favoriteProducts.map((product) => (
              <div
                key={product.id}
                className="glass-effect rounded-xl border border-secondary/20 p-6 transition-smooth hover:shadow-luxury-hover hover:border-secondary/40 group flex flex-col"
              >
                {/* Product Image/Icon */}
                <div className="text-5xl mb-4 group-hover:scale-110 transition-smooth">{product.image}</div>

                {/* Product Info */}
                <h3 className="text-lg font-semibold text-foreground mb-2 flex-1">{product.name}</h3>
                <p className="text-sm text-muted-foreground mb-4 flex-1">{product.description}</p>

                {/* Price */}
                <div className="text-2xl font-bold text-secondary mb-4">${product.price}</div>

                {/* Actions */}
                <div className="flex gap-2">
                  <Button
                    onClick={() => handleAddToCart(product)}
                    className="flex-1 bg-primary hover:bg-primary/90 text-white transition-smooth"
                    size="sm"
                  >
                    <ShoppingBag className="w-4 h-4 mr-1" />
                    {addedToCart === product.id ? "Added!" : "Add"}
                  </Button>
                  <Button
                    onClick={() => toggleFavorite(product.id)}
                    variant="outline"
                    size="sm"
                    className="border-secondary bg-secondary/10 text-secondary hover:bg-secondary/20"
                  >
                    <Heart className="w-4 h-4 fill-current" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}
