"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Star } from "lucide-react"
import type { AgentData } from "@/lib/agent-data"
import Image from "next/image"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

interface TestimonialsSectionProps {
  agent: AgentData
}

export function TestimonialsSection({ agent }: TestimonialsSectionProps) {
  return (
    <section className="py-24 md:py-32 bg-[#121212] relative overflow-hidden">
      {/* Subtle grid pattern */}
      <div className="absolute inset-0 opacity-[0.015] bg-[linear-gradient(rgba(212,175,55,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(212,175,55,0.1)_1px,transparent_1px)] [background-size:40px_40px]" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto space-y-16">
          <TestimonialsHeader />

          <div className="grid md:grid-cols-2 gap-6">
            {agent.testimonials.map((testimonial, index) => (
              <TestimonialCard key={index} testimonial={testimonial} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function TestimonialsHeader() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <div
      ref={ref}
      className={`text-center space-y-6 transition-all duration-1000 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
      <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white">Client Testimonials</h2>
      <div className="w-24 h-[2px] bg-gradient-to-r from-transparent via-[#d4af37] to-transparent mx-auto" />
    </div>
  )
}

function TestimonialCard({ testimonial, index }: { testimonial: any; index: number }) {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <Card
      ref={ref}
      className={`border-white/10 bg-[#0a0a0a]/50 backdrop-blur-sm hover:border-[#d4af37]/20 hover:shadow-[0_8px_30px_rgba(212,175,55,0.1)] hover:scale-[1.02] transition-all duration-500 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
      }`}
      style={{ transitionDelay: `${index * 200}ms` }}
    >
      <CardContent className="p-8 space-y-6">
        <div className="flex gap-1">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="h-5 w-5 fill-[#d4af37] text-[#d4af37]" />
          ))}
        </div>

        <p className="text-lg text-neutral-300 leading-relaxed">&ldquo;{testimonial.content}&rdquo;</p>

        <div className="flex items-center gap-4 pt-4 border-t border-white/10">
         <div className="relative w-14 h-14 rounded-full overflow-hidden ring-2 ring-[#d4af37]/20 flex items-center justify-center bg-[#1f1f1f]">
  {testimonial.image ? (
    <Image
      src={testimonial.image}
      alt={testimonial.name}
      fill
      className="object-cover"
    />
  ) : (
    <span className="text-white text-xl font-semibold">
      {testimonial.name.charAt(0)}
    </span>
  )}
</div>

          <div>
            <p className="font-semibold text-white">{testimonial.name}</p>
            <p className="text-sm text-neutral-500">{testimonial.role}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
