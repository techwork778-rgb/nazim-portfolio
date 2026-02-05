"use client"

import { Button } from "@/components/ui/button"
import { Phone, MessageCircle, Mail } from "lucide-react"
import { Globe , Instagram, Twitter, Linkedin } from "lucide-react"
import type { AgentData } from "@/lib/agent-data"
import Image from "next/image"
import { useEffect, useState } from "react"

interface HeroSectionProps {
  agent: AgentData
}

export function HeroSection({ agent }: HeroSectionProps) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0a] via-[#121212] to-[#1a1a1a] hero-gradient-animation" />

      {/* Luxury texture overlay */}
      <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(circle_at_20%_50%,#d4af37_0%,transparent_50%),radial-gradient(circle_at_80%_80%,#d4af37_0%,transparent_50%)]" />

      <div className="absolute top-1/4 -left-1/4 w-[800px] h-[800px] bg-gradient-to-r from-[#d4af37]/10 to-transparent rounded-full blur-3xl soft-oscillate pointer-events-none" />
      <div
        className="absolute bottom-1/3 -right-1/3 w-[600px] h-[600px] bg-gradient-to-l from-[#d4af37]/5 to-transparent rounded-full blur-3xl soft-oscillate pointer-events-none opacity-50"
        style={{ animationDelay: "2s" }}
      />

      {/* Subtle grid pattern */}
      <div className="absolute inset-0 opacity-[0.02] bg-[linear-gradient(rgba(212,175,55,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(212,175,55,0.1)_1px,transparent_1px)] [background-size:40px_40px]" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32 relative z-10 max-w-7xl w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div
            className={`order-2 lg:order-1 flex justify-center transition-all duration-1000 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          >
            <div className="relative group">
              {/* Enhanced cinematic glow effect */}
              <div className="absolute -inset-8 bg-gradient-to-br from-[#d4af37]/30 via-[#d4af37]/10 to-transparent rounded-full blur-3xl opacity-70 group-hover:opacity-90 transition-opacity duration-700" />

              <div className="relative w-[260px] h-[260px] sm:w-[300px] sm:h-[300px] md:w-[380px] md:h-[380px] lg:w-[440px] lg:h-[440px]">
                {/* Dramatic gold border with glow */}
                <div
                  className="absolute -inset-1 bg-gradient-to-br from-[#d4af37] via-[#f4e4bc] to-[#c9a961] rounded-full opacity-90 blur-md animate-pulse"
                  style={{ animationDuration: "3s" }}
                />
                <div className="absolute -inset-0.5 bg-gradient-to-br from-[#d4af37] to-[#c9a961] rounded-full" />

                {/* Inner contrast frame */}
                <div className="absolute inset-2 bg-[#0a0a0a] rounded-full" />

                {/* Image with cinematic overlay treatment */}
                <div className="absolute inset-3 rounded-full overflow-hidden shadow-[0_15px_50px_-10px_rgba(0,0,0,0.35)]">
  <Image
    src={agent.image || "/placeholder.svg"}
    alt={agent.name}
    fill
    className="object-cover"
    priority
  />
</div>


                {/* Subtle shine effect */}
                <div className="absolute top-[15%] left-[15%] w-[30%] h-[30%] bg-gradient-to-br from-white/10 to-transparent rounded-full blur-2xl" />
              </div>

              {/* Premium corner accents */}
              <div className="absolute -top-4 -right-4 w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 border-t-2 border-r-2 border-[#d4af37]/40 rounded-tr-3xl" />
              <div className="absolute -bottom-4 -left-4 w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 border-b-2 border-l-2 border-[#d4af37]/40 rounded-bl-3xl" />
            </div>
          </div>

          <div
            className={`order-1 lg:order-2 text-center lg:text-left space-y-5 md:space-y-7 transition-all duration-1000 delay-300 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          >
            {/* Luxury badge */}
            <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 rounded-full bg-[#d4af37]/10 backdrop-blur-sm border border-[#d4af37]/20">
              <div className="w-2 h-2 rounded-full bg-[#d4af37] shadow-[0_0_8px_rgba(212,175,55,0.6)]" />
              <p className="text-[9px] sm:text-[10px] uppercase tracking-[0.15em] sm:tracking-[0.2em] text-[#d4af37] font-semibold">
                Luxury Real Estate Advisor
              </p>
            </div>

            {/* Main content hierarchy */}
            <div className="space-y-4 md:space-y-5">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-serif font-bold text-balance leading-[0.95] text-white tracking-tight">
                {agent.name}
              </h1>

              <div className="space-y-3 pt-1">
                <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-light text-[#d4af37] tracking-wide">
                  {agent.designation}
                </p>

                <div className="w-14 sm:w-16 h-[1px] bg-gradient-to-r from-[#d4af37] to-transparent mx-auto lg:mx-0" />

                <p className="text-xs sm:text-sm md:text-base text-neutral-300 max-w-xl mx-auto lg:mx-0 text-pretty leading-relaxed px-2 sm:px-0">
                  Connecting discerning clients with Dubai's most exclusive properties. Unparalleled market expertise,
                  discretion, and results.
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start pt-3">
              <Button
                size="lg"
                className="gap-2 h-11 sm:h-12 md:h-14 px-5 sm:px-6 md:px-8 text-xs sm:text-sm md:text-base font-medium bg-[#d4af37] hover:bg-[#c9a961] text-black shadow-[0_8px_30px_rgb(212,175,55,0.3)] hover:shadow-[0_12px_40px_rgb(212,175,55,0.4)] transition-all duration-300 hover:scale-[1.02] border border-[#f4e4bc]/20"
                asChild
              >
                <a href={`tel:${agent.phone}`}>
                  <Phone className="h-4 w-4" />
                  <span className="font-semibold">Call Now</span>
                </a>
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="gap-2 h-11 sm:h-12 md:h-14 px-5 sm:px-6 md:px-8 text-xs sm:text-sm md:text-base font-medium border-2 border-[#d4af37]/30 bg-transparent text-white hover:bg-[#d4af37]/10 hover:border-[#d4af37]/60 backdrop-blur-sm transition-all duration-300 hover:scale-[1.02]"
                asChild
              >
                <a href={"https://wa.link/pvxs8a"} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="h-4 w-4" />
                  <span className="font-medium">WhatsApp</span>
                </a>
              </Button>
            </div>

            {agent.social && (
              <div className="flex items-center gap-3 justify-center lg:justify-start pt-2">
                <div className="h-px w-8 bg-gradient-to-r from-transparent to-white/10" />
                <div className="flex items-center gap-2.5">
                  {agent.social.website && (
                    <a
                      href={agent.social.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center w-9 h-9 rounded-full bg-white/5 hover:bg-[#d4af37]/10 border border-white/10 hover:border-[#d4af37]/30 text-neutral-400 hover:text-[#d4af37] transition-all duration-300 group"
                      aria-label="Globe"
                    >
                      <Globe className="h-4 w-4" />
                    </a>
                  )}
                  {agent.social.instagram && (
                    <a
                      href={agent.social.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center w-9 h-9 rounded-full bg-white/5 hover:bg-[#d4af37]/10 border border-white/10 hover:border-[#d4af37]/30 text-neutral-400 hover:text-[#d4af37] transition-all duration-300 group"
                      aria-label="Instagram"
                    >
                      <Instagram className="h-4 w-4" />
                    </a>
                  )}
                  {/* {agent.social.twitter && (
                    <a
                      href={agent.social.twitter}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center w-9 h-9 rounded-full bg-white/5 hover:bg-[#d4af37]/10 border border-white/10 hover:border-[#d4af37]/30 text-neutral-400 hover:text-[#d4af37] transition-all duration-300 group"
                      aria-label="X (Twitter)"
                    >
                      <Twitter className="h-4 w-4" />
                    </a>
                  )} */}
                  {agent.social.linkedin && (
                    <a
                      href={agent.social.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center w-9 h-9 rounded-full bg-white/5 hover:bg-[#d4af37]/10 border border-white/10 hover:border-[#d4af37]/30 text-neutral-400 hover:text-[#d4af37] transition-all duration-300 group"
                      aria-label="LinkedIn"
                    >
                      <Linkedin className="h-4 w-4" />
                    </a>
                  )}
                </div>
                <div className="h-px w-8 bg-gradient-to-l from-transparent to-white/10" />
              </div>
            )}

            <div className="pt-4 md:pt-6 flex flex-col sm:flex-row gap-3 sm:gap-6 justify-center lg:justify-start text-[10px] sm:text-xs border-t border-white/5">
              <a
                href={`tel:${agent.phone}`}
                className="flex items-center justify-center lg:justify-start gap-2 text-neutral-400 hover:text-[#d4af37] transition-all duration-300 group pt-4 md:pt-6"
              >
                <div className="flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/5 group-hover:bg-[#d4af37]/10 border border-white/10 group-hover:border-[#d4af37]/30 transition-all duration-300 flex-shrink-0">
                  <Phone className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                </div>
                <span className="font-medium tracking-wide">{agent.phone}</span>
              </a>

              <a
                href={`mailto:${agent.email}`}
                className="flex items-center justify-center lg:justify-start gap-2 text-neutral-400 hover:text-[#d4af37] transition-all duration-300 group pt-4 md:pt-6"
              >
                <div className="flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/5 group-hover:bg-[#d4af37]/10 border border-white/10 group-hover:border-[#d4af37]/30 transition-all duration-300 flex-shrink-0">
                  <Mail className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                </div>
                <span className="font-medium tracking-wide break-all sm:break-normal">{agent.email}</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom fade for smooth transition */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent pointer-events-none" />
    </section>
  )
}
