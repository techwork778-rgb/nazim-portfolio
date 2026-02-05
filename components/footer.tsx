import Image from "next/image"
import type { AgentData } from "@/lib/agent-data"

interface FooterProps {
  agent: AgentData
  logo?: string
}

export function Footer({ agent, logo }: FooterProps) {
  return (
    <footer className="border-t border-white/10 bg-[#0a0a0a]">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="max-w-6xl mx-auto space-y-8">
          <div className="flex justify-center">
            {logo && (
              <div className="relative w-12 h-12 md:w-14 md:h-14">
                <Image src={logo || "/placeholder.svg"} alt="Deen Properties" fill className="object-contain" />
              </div>
            )}
          </div>

          <div className="text-center space-y-6">
            <p className="text-3xl font-serif font-bold text-white">{agent.name}</p>
            <p className="text-sm text-[#d4af37] tracking-wider uppercase">{agent.designation}</p>

            <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-[#d4af37]/50 to-transparent mx-auto" />

            <div className="flex flex-wrap justify-center gap-6 text-sm text-neutral-400">
              <a href={`tel:${agent.phone}`} className="hover:text-[#d4af37] transition-colors duration-300">
                {agent.phone}
              </a>
              <span className="text-white/20">•</span>
              <a href={`mailto:${agent.email}`} className="hover:text-[#d4af37] transition-colors duration-300">
                {agent.email}
              </a>
            </div>

            <p className="text-xs text-neutral-600 pt-8">
              © {new Date().getFullYear()} {agent.name}. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
