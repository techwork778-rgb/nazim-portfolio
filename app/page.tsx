// import { Header } from "@/components/header"
import { agentData } from "@/lib/agent-data"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { ExpertiseSection } from "@/components/expertise-section"
import { PropertiesSection } from "@/components/properties-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <>
      {/* <Header logo="/images/deen-property-logo-new.png" /> */}
      {/* <main className="min-h-screen overflow-x-hidden pt-20 md:pt-24"> */}
        <section id="home">
          <HeroSection agent={agentData} />
        </section>
        <section id="about">
          <AboutSection agent={agentData} />
        </section>
        <section id="expertise">
          <ExpertiseSection agent={agentData} />
        </section>
        {/* <section id="properties">
          <PropertiesSection agent={agentData} />
        </section> */}
        <section id="testimonials">
          <TestimonialsSection agent={agentData} />
        </section>
        <ContactSection agent={agentData} />
        <Footer agent={agentData} />
      {/* </main> */}
    </>
  )
}
