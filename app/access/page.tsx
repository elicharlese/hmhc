"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ChevronLeft, Wallet, Lock, Check } from "lucide-react"
import { useState } from "react"

export default function AccessPage() {
  const [walletConnected, setWalletConnected] = useState(false)
  const [isVerifying, setIsVerifying] = useState(false)

  const handleConnectWallet = async () => {
    setIsVerifying(true)
    // Simulate Solana wallet connection
    setTimeout(() => {
      setWalletConnected(true)
      setIsVerifying(false)
    }, 2000)
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-black via-red-950/20 to-black">
      {/* Background effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-red-600/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-600/5 rounded-full blur-3xl"></div>
      </div>

      {/* Navigation */}
      <nav className="relative z-10 flex justify-between items-center px-8 py-6 border-b border-yellow-700/20">
        <Link href="/" className="flex items-center gap-2 text-amber-400 hover:text-amber-300 transition">
          <ChevronLeft className="w-5 h-5" />
          Back
        </Link>
        <div className="text-lg font-bold text-amber-400">ACCESS VERIFICATION</div>
        <div className="w-20"></div>
      </nav>

      {/* Main Content */}
      <div className="relative z-10 min-h-[calc(100vh-80px)] flex items-center justify-center px-8 py-20">
        <div className="w-full max-w-md">
          {/* Velvet rope styling */}
          <div className="mb-8 text-center">
            <h1 className="text-4xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-amber-400 mb-2">
              EXCLUSIVE ACCESS
            </h1>
            <div className="h-1 w-20 bg-gradient-to-r from-red-600 to-amber-400 mx-auto rounded"></div>
          </div>

          {/* Wallet Connection Card */}
          <div className="gradient-border-primary rounded-2xl p-8 blur-shadow mb-8 relative">
            <div className="space-y-6">
              {/* Status indicator */}
              <div className="text-center">
                <div
                  className={`w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4 ${
                    walletConnected
                      ? "bg-green-600/20 border-2 border-green-500"
                      : "bg-amber-600/20 border-2 border-amber-500"
                  }`}
                >
                  {walletConnected ? (
                    <Check className="w-8 h-8 text-green-400" />
                  ) : (
                    <Wallet className="w-8 h-8 text-amber-400" />
                  )}
                </div>
                <p className="text-sm text-gray-400">{walletConnected ? "Wallet Connected" : "Awaiting Connection"}</p>
              </div>

              {/* Steps */}
              <div className="space-y-3">
                {[
                  { num: 1, text: "Connect your Solana wallet", active: true },
                  { num: 2, text: "Verify token ownership", active: walletConnected },
                  { num: 3, text: "Gain exclusive access", active: walletConnected },
                ].map((step) => (
                  <div key={step.num} className="flex items-center gap-4">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                        step.active ? "bg-amber-500 text-black" : "bg-gray-700 text-gray-400"
                      }`}
                    >
                      {step.num}
                    </div>
                    <span className={step.active ? "text-white" : "text-gray-600"}>{step.text}</span>
                  </div>
                ))}
              </div>

              {/* Connect Button */}
              <Button
                onClick={handleConnectWallet}
                disabled={isVerifying || walletConnected}
                className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-bold py-3 rounded-lg blur-shadow-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isVerifying && <Wallet className="w-4 h-4 mr-2 animate-spin" />}
                {walletConnected ? "✓ Connected" : isVerifying ? "Connecting..." : "Connect Solana Wallet"}
              </Button>
            </div>
          </div>

          {/* Access Requirements */}
          <div className="gradient-border-gold rounded-2xl p-6 blur-shadow">
            <h3 className="text-amber-400 font-bold mb-4 flex items-center gap-2">
              <Lock className="w-5 h-5" />
              MEMBERSHIP REQUIREMENTS
            </h3>
            <ul className="space-y-3 text-sm text-gray-300">
              <li className="flex items-start gap-3">
                <span className="text-red-500 mt-1">→</span>
                <span>Hold minimum 100 CLUB tokens</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-red-500 mt-1">→</span>
                <span>Hold official HMH NFT membership card</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-red-500 mt-1">→</span>
                <span>Active Solana mainnet wallet</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-red-500 mt-1">→</span>
                <span>Maintain minimum balance for access</span>
              </li>
            </ul>
          </div>

          {/* Next Step */}
          {walletConnected && (
            <Link href="/vip" className="block mt-8">
              <Button className="w-full bg-amber-500 hover:bg-amber-600 text-black font-bold py-3 rounded-lg">
                Proceed to VIP Lounge
              </Button>
            </Link>
          )}
        </div>
      </div>
    </main>
  )
}
