"use client"

import type { AgentData } from "@/lib/agent-data"
import { Award, TrendingUp, Users, Shield } from "lucide-react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

interface AboutSectionProps {
  agent: AgentData
}

export function AboutSection({ agent }: AboutSectionProps) {
  return (
    <section className="py-20 md:py-28 bg-[#0a0a0a] relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(circle_at_20%_30%,#d4af37_0%,transparent_60%)]" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-[#d4af37]/20 to-transparent" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-12 max-w-6xl relative z-10">
        <AboutHeader />

        <div className="space-y-12 md:space-y-16">
          <IntroStatement agent={agent} />
          <StatsGrid />
        </div>
      </div>
    </section>
  )
}

function AboutHeader() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <div
      ref={ref}
      className={`text-center mb-12 md:mb-16 transition-all duration-1000 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
      <div className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#d4af37]/5 backdrop-blur-sm border border-[#d4af37]/20 mb-6">
        <div className="w-1.5 h-1.5 rounded-full bg-[#d4af37] animate-pulse" />
        <span className="text-xs uppercase tracking-[0.25em] text-[#d4af37] font-semibold">About</span>
      </div>

      <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white leading-[1.1] text-balance max-w-3xl mx-auto px-4">
        Redefining Luxury Real Estate
      </h2>
    </div>
  )
}

function IntroStatement({ agent }: { agent: AgentData }) {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <div
      ref={ref}
      className={`max-w-3xl mx-auto text-center transition-all duration-1000 delay-150 px-4 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
      <p className="text-lg sm:text-xl md:text-2xl font-light text-white/90 leading-relaxed text-balance">
        {agent.bio.intro}
      </p>

      <div className="mt-6 md:mt-8 flex items-center justify-center gap-3">
        <div className="w-12 sm:w-16 h-px bg-gradient-to-r from-transparent via-[#d4af37]/30 to-transparent" />
        <div className="w-2 h-2 rounded-full bg-[#d4af37]/40" />
        <div className="w-12 sm:w-16 h-px bg-gradient-to-r from-transparent via-[#d4af37]/30 to-transparent" />
      </div>
    </div>
  )
}

function StatsGrid() {
  const { ref, isVisible } = useScrollAnimation()

  const stats = [
    { icon: Award, value: "15+", label: "Years of Excellence" },
    { icon: TrendingUp, value: "5B+", label: "AED in Sales" },
    { icon: Users, value: "1000+", label: "Satisfied Clients" },
    { icon: Shield, value: "100%", label: "Trust & Integrity" },
  ]

  return (
    <div
      ref={ref}
      className={`transition-all duration-1000 delay-300 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 md:gap-6 px-4">
        {stats.map((stat, index) => (
          <StatCard key={index} {...stat} index={index} />
        ))}
      </div>
    </div>
  )
}

function StatCard({ icon: Icon, value, label, index }: any) {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <div
      ref={ref}
      className={`relative bg-gradient-to-br from-[#d4af37]/10 to-[#d4af37]/5 backdrop-blur-sm border border-white/5 rounded-xl sm:rounded-2xl p-5 sm:p-6 md:p-8 hover:border-[#d4af37]/30 hover:scale-105 transition-all duration-500 group ${
        isVisible ? "opacity-100 scale-100" : "opacity-0 scale-90"
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className="flex flex-col items-center text-center space-y-3 sm:space-y-4">
        <div className="flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-full bg-[#d4af37]/10 border border-[#d4af37]/20 group-hover:bg-[#d4af37]/20 group-hover:scale-110 transition-all duration-500">
          <Icon className="h-5 w-5 sm:h-6 sm:w-6 md:h-7 md:w-7 text-[#d4af37]" />
        </div>

        <div className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-white leading-none">{value}</div>

        <div className="text-xs sm:text-sm text-neutral-400 font-medium leading-tight">{label}</div>
      </div>

      <div className="absolute inset-0 rounded-xl sm:rounded-2xl bg-[#d4af37]/0 group-hover:bg-[#d4af37]/5 transition-all duration-500 pointer-events-none" />
    </div>
  )
}
