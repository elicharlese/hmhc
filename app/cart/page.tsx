"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Trash2, Minus, Plus } from "lucide-react"
import { useCart } from "@/contexts/cart-context"

export default function Cart() {
  const { items, removeFromCart, updateQuantity, total } = useCart()

  return (
    <main className="min-h-screen bg-background">
      {/* Background effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-red-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-amber-600/10 rounded-full blur-3xl"></div>
      </div>

      {/* Navigation */}
      <nav className="relative z-10 border-b border-border backdrop-blur-md bg-background/80">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <Link
            href="/products"
            className="flex items-center gap-2 text-foreground hover:text-secondary transition-smooth"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="text-lg font-bold tracking-tight">Back to Shop</span>
          </Link>
        </div>
      </nav>

      {/* Cart Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 py-16">
        <h1 className="text-4xl font-bold text-foreground mb-12">Shopping Cart</h1>

        {items.length === 0 ? (
          <div className="glass-effect rounded-xl border border-secondary/20 p-12 text-center">
            <p className="text-muted-foreground mb-6">Your cart is empty</p>
            <Link href="/products">
              <Button className="bg-primary hover:bg-primary/90 text-white">Continue Shopping</Button>
            </Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="glass-effect rounded-lg border border-secondary/20 p-6 flex items-center gap-6 transition-smooth hover:shadow-luxury-hover hover:border-secondary/40"
                >
                  {/* Product Image */}
                  <div className="text-4xl">{item.image}</div>

                  {/* Product Info */}
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-foreground">{item.name}</h3>
                    <p className="text-secondary font-semibold mt-1">${item.price}</p>
                  </div>

                  {/* Quantity Controls */}
                  <div className="flex items-center gap-2 border border-border rounded-lg p-2 bg-background/50">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="p-1 hover:bg-secondary/20 rounded transition-smooth"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-8 text-center font-semibold">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="p-1 hover:bg-secondary/20 rounded transition-smooth"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Subtotal */}
                  <div className="text-right w-24">
                    <p className="text-sm text-muted-foreground mb-1">Subtotal</p>
                    <p className="text-lg font-bold text-secondary">${item.price * item.quantity}</p>
                  </div>

                  {/* Remove Button */}
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="p-2 hover:bg-destructive/20 rounded-lg transition-smooth text-destructive"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="glass-effect rounded-xl border border-secondary/20 p-8 h-fit sticky top-24">
              <h2 className="text-xl font-bold text-foreground mb-6">Order Summary</h2>

              <div className="space-y-4 mb-6 pb-6 border-b border-border">
                <div className="flex justify-between text-muted-foreground">
                  <span>Subtotal</span>
                  <span>${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Shipping</span>
                  <span>Free</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Tax</span>
                  <span>$0.00</span>
                </div>
              </div>

              <div className="flex justify-between items-center mb-6">
                <span className="font-semibold text-foreground">Total</span>
                <span className="text-2xl font-bold text-secondary">${total.toFixed(2)}</span>
              </div>

              <Button className="w-full bg-primary hover:bg-primary/90 text-white font-semibold py-6 mb-4">
                Proceed to Checkout
              </Button>

              <Link href="/products" className="block">
                <Button
                  variant="outline"
                  className="w-full border-border text-foreground hover:bg-accent/10 bg-transparent"
                >
                  Continue Shopping
                </Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </main>
  )
}
