// Data structure for agent information - easily customizable for different agents
export interface AgentData {
  name: string
  designation: string
  phone: string
  whatsapp: string
  email: string
  companyPhone: string
  image: string
  social?: {
    website?: string
    instagram?: string
    twitter?: string
    linkedin?: string
  }
  bio: {
    intro: string
    experience: string
  }
  expertise: {
    icon: string
    title: string
    description: string
  }[]
  properties: {
    id: number
    image: string
    title: string
    location: string
    price: string
    beds: number
    baths: number
    sqft: string
    type: string
  }[]
  testimonials: {
    name: string
    role: string
    content: string
    image: string
  }[]
}

export const agentData: AgentData = {
  name: "Nazim AB Mirza",
  designation: "Luxury Real Estate Advisor",
  phone: "+971 55 976 7195",
  whatsapp: "+971 55 976 7195",
  email: "nazim@deenpropertiesuae.com",
  companyPhone: "+971 50 885 8144",
  image: "/nazim-mirza.jpg",
  social: {
    website: "https://www.deenpropertiesuae.com",
    instagram: "https://www.instagram.com/iamnabm?igsh=NDRxa3BseGNqamdk",
    twitter: "https://twitter.com/sarahalmansouri",
    linkedin: "https://www.linkedin.com/in/nazim-ab-mirza-®-77813a53",
  },
  bio: {
    intro:
      "With over 15+ years of experience in Dubai's luxury real estate market, I specialize in connecting discerning clients with exceptional properties across the Emirates. My commitment to excellence and deep market knowledge ensures every transaction is seamless and successful.",
    experience:
      "I've facilitated over 5 Billion AED in luxury property transactions, working with high-net-worth individuals, investors, and families seeking their dream homes in Dubai's most prestigious communities.",
  },
  expertise: [
    {
      icon: "building",
      title: "Luxury Residential",
      description:
        "Dubai’s luxury residential market offers refined living in exclusive communities, with properties across Dubai Creek Harbour, Dubai Hills Estate, Downtown Dubai, and more.",
    },
    {
      icon: "chart",
      title: "Investment Advisory",
      description: "Our investment advisory services deliver tailored strategies designed to maximize returns, manage risk, and unlock long-term value in Dubai’s real estate market",
    },
    {
      icon: "users",
      title: "Client-Centric Service",
      description:
        "Personalized approach with 24/7 availability and multilingual support in Arabic, English, and French",
    },
    {
      icon: "shield",
      title: "Trusted Expertise",
      description: "Certified real estate professional with extensive network and proven track record",
    },
  ],
  properties: [
    {
      id: 1,
      image: "/luxury-dubai-villa-exterior.jpg",
      title: "Contemporary Villa",
      location: "Emirates Hills",
      price: "45,000,000 AED",
      beds: 6,
      baths: 7,
      sqft: "12,500",
      type: "Villa",
    },
    {
      id: 2,
      image: "/dubai-penthouse-skyline-view.jpg",
      title: "Sky Penthouse",
      location: "Downtown Dubai",
      price: "28,500,000 AED",
      beds: 4,
      baths: 5,
      sqft: "8,200",
      type: "Penthouse",
    },
    {
      id: 3,
      image: "/palm-jumeirah-beachfront-villa.jpg",
      title: "Beachfront Estate",
      location: "Palm Jumeirah",
      price: "62,000,000 AED",
      beds: 7,
      baths: 8,
      sqft: "15,000",
      type: "Villa",
    },
  ],
  testimonials: [
    {
      name: "Abdulaziz Al Mazrou",
      role: "Homeowners",
      content:
        "Me and my family felt so lucky to work with a guy like Mr. nazim such a professional man to work with. He is the owner of the company and he takes a good care of his clients. Needs and vision i recommend everybody to start an investment with him such a great guy.",
      image: "",
    },
    {
      name: "Esayas Morka",
      role: "Homeowners",
      content:
        "Nazim is the best!!! He was thorough and professional and great to work with. He was extremely honest, upfront and was able to find us great apartments that fit right in our price range. He was extremely communicative and easy to reach to answer any of our questions at all time. We felt lucky to find him and his company, DEEN Properties. Thank you!!!",
      image: "",
    },
  ],
}
