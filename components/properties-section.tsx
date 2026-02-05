"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Bed, Bath, Square } from "lucide-react"
import type { AgentData } from "@/lib/agent-data"
import Image from "next/image"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

interface PropertiesSectionProps {
  agent: AgentData
}

export function PropertiesSection({ agent }: PropertiesSectionProps) {
  return (
    <section className="py-24 md:py-32 bg-[#0a0a0a] relative overflow-hidden">
      {/* Luxury radial accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#d4af37]/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-7xl mx-auto space-y-16">
          <PropertiesHeader />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {agent.properties.map((property, index) => (
              <PropertyCard key={property.id} property={property} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function PropertiesHeader() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <div
      ref={ref}
      className={`text-center space-y-6 transition-all duration-1000 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
      <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white">Featured Properties</h2>
      <div className="w-24 h-[2px] bg-gradient-to-r from-transparent via-[#d4af37] to-transparent mx-auto" />
      <p className="text-lg text-neutral-400 max-w-2xl mx-auto">
        Explore a curated selection of Dubai's most prestigious properties
      </p>
    </div>
  )
}

function PropertyCard({ property, index }: { property: any; index: number }) {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <Card
      ref={ref}
      className={`overflow-hidden border-white/10 bg-[#121212]/80 backdrop-blur-sm hover:border-[#d4af37]/30 hover:shadow-[0_20px_60px_rgba(212,175,55,0.15)] hover:scale-[1.02] transition-all duration-500 group ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
      }`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      <div className="relative h-64 overflow-hidden">
        <Image
          src={property.image || "/placeholder.svg"}
          alt={property.title}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        <Badge className="absolute top-4 right-4 bg-[#d4af37] text-black border-0 font-semibold">{property.type}</Badge>
      </div>
      <CardContent className="p-6 space-y-4">
        <div className="space-y-2">
          <h3 className="text-xl font-serif font-semibold text-white group-hover:text-[#d4af37] transition-colors duration-300">
            {property.title}
          </h3>
          <p className="text-sm text-neutral-500">{property.location}</p>
        </div>

        <p className="text-2xl font-bold text-[#d4af37]">{property.price}</p>

        <div className="flex items-center gap-5 pt-4 border-t border-white/10 text-sm text-neutral-400">
          <div className="flex items-center gap-2">
            <Bed className="h-4 w-4" />
            <span>{property.beds}</span>
          </div>
          <div className="flex items-center gap-2">
            <Bath className="h-4 w-4" />
            <span>{property.baths}</span>
          </div>
          <div className="flex items-center gap-2">
            <Square className="h-4 w-4" />
            <span>{property.sqft}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
