"use client"

import type { AgentData } from "@/lib/agent-data"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

interface ExpertiseSectionProps {
  agent: AgentData
}

export function ExpertiseSection({ agent }: ExpertiseSectionProps) {
  return (
    <section className="py-24 md:py-32 bg-[#121212] relative overflow-hidden">
      {/* Subtle texture overlay */}
      <div className="absolute inset-0 opacity-[0.015] bg-[linear-gradient(rgba(212,175,55,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(212,175,55,0.1)_1px,transparent_1px)] [background-size:60px_60px]" />

      {/* Radial accent */}
      <div className="absolute top-1/4 right-1/4 w-[600px] h-[600px] bg-[#d4af37]/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-7xl mx-auto space-y-16 md:space-y-20">
          {/* Section header with animation */}
          <ExpertiseHeader />

          {/* Modern card grid with staggered animations */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {agent.expertise.map((item, index) => (
              <ExpertiseCard key={index} item={item} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function ExpertiseHeader() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <div
      ref={ref}
      className={`text-center space-y-6 transition-all duration-1000 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#d4af37]/10 backdrop-blur-sm border border-[#d4af37]/20">
        <div className="w-1.5 h-1.5 rounded-full bg-[#d4af37]" />
        <p className="text-xs uppercase tracking-[0.2em] text-[#d4af37] font-semibold">Specializations</p>
      </div>
      <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white">Areas of Expertise</h2>
      <div className="w-24 h-[2px] bg-gradient-to-r from-transparent via-[#d4af37] to-transparent mx-auto" />
    </div>
  )
}

function ExpertiseCard({ item, index }: { item: any; index: number }) {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <div
      ref={ref}
      className={`group relative transition-all duration-700 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
      }`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      {/* Card container */}
      <div className="relative h-full bg-gradient-to-br from-[#0a0a0a] to-[#121212] border border-white/5 rounded-2xl p-8 hover:border-[#d4af37]/30 transition-all duration-500 overflow-hidden">
        {/* Hover glow effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#d4af37]/0 via-[#d4af37]/0 to-[#d4af37]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {/* Content */}
        <div className="relative z-10 h-full flex flex-col">
          {/* Number badge */}
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#d4af37]/10 border border-[#d4af37]/20 mb-8 group-hover:bg-[#d4af37]/15 group-hover:border-[#d4af37]/40 group-hover:scale-110 transition-all duration-500">
            <span className="text-xl font-serif font-bold text-[#d4af37]">0{index + 1}</span>
          </div>

          {/* Title */}
          <h3 className="text-2xl lg:text-3xl font-serif font-bold text-white mb-4 group-hover:text-[#d4af37] transition-colors duration-500">
            {item.title}
          </h3>

          {/* Gold divider */}
          <div className="w-12 h-[2px] bg-gradient-to-r from-[#d4af37] to-transparent mb-6 group-hover:w-20 transition-all duration-500" />

          {/* Description */}
          <p className="text-neutral-400 leading-relaxed text-sm lg:text-base group-hover:text-neutral-300 transition-colors duration-500">
            {item.description}
          </p>
        </div>
      </div>
    </div>
  )
}
