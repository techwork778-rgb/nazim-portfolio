"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Phone, Mail, MessageCircle, Building2 } from "lucide-react"
import type { AgentData } from "@/lib/agent-data"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

interface ContactSectionProps {
  agent: AgentData
}

export function ContactSection({ agent }: ContactSectionProps) {
  return (
    <section id="contact" className="py-24 md:py-32 bg-[#0a0a0a] relative overflow-hidden">
      {/* Radial glow accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-[#d4af37]/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-5xl mx-auto space-y-16">
          <ContactHeader />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <ContactCard
              icon={Building2}
              title="D E E N Properties"
              info={agent.companyPhone}
              buttonText="Call"
              href={`tel:${agent.companyPhone}`}
              index={0}
            />
            <ContactCard
              icon={Phone}
              title="Direct"
              info={agent.phone}
              buttonText="Call"
              href={`tel:${agent.phone}`}
              index={1}
            />
            <ContactCard
              icon={Mail}
              title="Email"
              info={agent.email}
              buttonText="Send Email"
              href={`mailto:${agent.email}`}
              index={2}
            />
            <ContactCard
              icon={MessageCircle}
              title="WhatsApp"
              info="Available 24/7"
              buttonText="Message"
              href={"https://wa.link/pvxs8a"}
              primary
              index={3}
            />
          </div>
        </div>
      </div>
    </section>
  )
}

function ContactHeader() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <div
      ref={ref}
      className={`text-center space-y-6 transition-all duration-1000 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
      <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white">Get In Touch</h2>
      <div className="w-24 h-[2px] bg-gradient-to-r from-transparent via-[#d4af37] to-transparent mx-auto" />
      <p className="text-lg text-neutral-400 max-w-2xl mx-auto text-pretty leading-relaxed">
        Ready to find your dream property or discuss investment opportunities? I'm here to help you every step of the
        way.
      </p>
    </div>
  )
}

function ContactCard({ icon: Icon, title, info, buttonText, href, primary, index }: any) {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <Card
      ref={ref}
      className={`border-white/10 bg-[#121212]/80 backdrop-blur-sm hover:border-[#d4af37]/30 hover:shadow-[0_12px_40px_rgba(212,175,55,0.15)] hover:scale-[1.05] transition-all duration-500 group ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
      }`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      <CardContent className="p-6 md:p-6 text-center space-y-4 md:space-y-6">
        <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-[#d4af37]/10 flex items-center justify-center mx-auto border border-[#d4af37]/20 group-hover:bg-[#d4af37]/15 group-hover:border-[#d4af37]/30 group-hover:scale-110 transition-all duration-500">
          <Icon className="h-6 w-6 md:h-7 md:w-7 text-[#d4af37]" />
        </div>
        <div>
          <p className="font-semibold text-white mb-1 md:mb-2 text-base md:text-lg">{title}</p>
          <p className="text-xs md:text-sm text-neutral-400 break-all">{info}</p>
        </div>
        <Button
          className={`w-full text-sm md:text-base transition-all duration-300 ${
            primary
              ? "bg-[#d4af37] text-black hover:bg-[#c9a961] font-semibold"
              : "bg-transparent border-2 border-[#d4af37]/30 text-white hover:bg-[#d4af37]/10 hover:border-[#d4af37]/60"
          }`}
          asChild
        >
          <a
            href={href}
            target={href.startsWith("https") ? "_blank" : undefined}
            rel={href.startsWith("https") ? "noopener noreferrer" : undefined}
          >
            {buttonText}
          </a>
        </Button>
      </CardContent>
    </Card>
  )
}
