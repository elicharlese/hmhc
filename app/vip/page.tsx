"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ChevronLeft, Crown, Music, Zap, Users } from "lucide-react"

export default function VIPPage() {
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
        <div className="text-lg font-bold text-amber-400 flex items-center gap-2">
          <Crown className="w-5 h-5" />
          VIP LOUNGE
        </div>
        <div className="w-20"></div>
      </nav>

      {/* Main Content */}
      <div className="relative z-10 min-h-[calc(100vh-80px)] px-8 py-20">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-red-600 mb-4">
              WELCOME TO THE VIP LOUNGE
            </h1>
            <p className="text-gray-400 text-lg">Reserved exclusively for CLUB token holders and NFT members</p>
          </div>

          {/* VIP Perks Grid */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {[
              {
                icon: <Music className="w-8 h-8" />,
                title: "LIVE JAZZ NIGHTS",
                desc: "Weekly performances by world-class jazz musicians. Private events for VIP members only.",
              },
              {
                icon: <Users className="w-8 h-8" />,
                title: "EXCLUSIVE COMMUNITY",
                desc: "Connect with fellow crypto enthusiasts and blockchain innovators in our private Discord.",
              },
              {
                icon: <Zap className="w-8 h-8" />,
                title: "EARLY ACCESS",
                desc: "First access to new NFT drops, token launches, and special club events.",
              },
              {
                icon: <Crown className="w-8 h-8" />,
                title: "VIP BENEFITS",
                desc: "Premium rewards, exclusive merchandise, and special trading fees within the club.",
              },
            ].map((perk, i) => (
              <div
                key={i}
                className="gradient-border-accent rounded-2xl p-8 blur-shadow hover:shadow-lg hover:shadow-red-600/20 transition-all duration-300 group"
              >
                <div className="text-amber-400 mb-4 group-hover:scale-110 transition-transform">{perk.icon}</div>
                <h3 className="text-xl font-bold text-white mb-3">{perk.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{perk.desc}</p>
              </div>
            ))}
          </div>

          {/* Member Stats */}
          <div className="gradient-border-gold rounded-2xl p-8 blur-shadow mb-16">
            <h2 className="text-2xl font-bold text-amber-400 mb-8 text-center">YOUR MEMBERSHIP</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { label: "Status", value: "ACTIVE ✓" },
                { label: "Member Since", value: "Nov 2024" },
                { label: "CLUB Tokens", value: "1,250" },
                { label: "NFTs Held", value: "3" },
              ].map((stat, i) => (
                <div key={i} className="text-center">
                  <p className="text-gray-500 text-sm mb-2">{stat.label}</p>
                  <p className="text-2xl font-bold text-amber-400">{stat.value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Upcoming Events */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-white mb-8">UPCOMING EVENTS</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  date: "DEC 5",
                  event: "Midnight Jazz Sessions",
                  time: "10 PM - 2 AM",
                },
                {
                  date: "DEC 12",
                  event: "Solana Blockchain Meetup",
                  time: "8 PM - 11 PM",
                },
                {
                  date: "DEC 18",
                  event: "NFT Art Exhibition",
                  time: "6 PM - 10 PM",
                },
              ].map((evt, i) => (
                <div
                  key={i}
                  className="gradient-border-primary rounded-xl p-6 blur-shadow text-center hover:translate-y-[-4px] transition-transform"
                >
                  <p className="text-red-500 font-bold text-sm mb-2">{evt.date}</p>
                  <p className="text-white font-bold text-lg mb-3">{evt.event}</p>
                  <p className="text-gray-400 text-sm">{evt.time}</p>
                  <Button className="mt-4 w-full bg-amber-500 hover:bg-amber-600 text-black font-bold rounded-lg py-2">
                    RSVP
                  </Button>
                </div>
              ))}
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center">
            <p className="text-gray-400 mb-6">Manage your membership and trading</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-bold px-8 py-3 rounded-lg blur-shadow-primary">
                VIEW DASHBOARD
              </Button>
              <Button
                variant="outline"
                className="border-2 border-amber-500 text-amber-400 hover:bg-amber-500/10 font-bold px-8 py-3 rounded-lg bg-transparent"
              >
                COMMUNITY DISCORD
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="relative z-10 border-t border-yellow-700/20 px-8 py-8 text-center text-gray-500 text-sm mt-20">
        <p>🎭 The He Man Haters Club | Where Crypto Meets Luxury | Powered by Solana</p>
      </footer>
    </main>
  )
}
