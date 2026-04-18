import { Wallet, ShieldCheck, Clock, Shield } from "lucide-react"
import { ServiceCard } from "../cards/ServiceCard"

const services = [
  {
    title: "Affordable Property Rates",
    description: "Strategic financial planning to optimize your property investment and affordability.",
    Icon: Wallet
  },
  {
    title: "Guaranteed Quality Homes",
    description: "Every listing undergoes a rigorous curation process to meet our high architectural standards.",
    Icon: ShieldCheck
  },
  {
    title: "Fast and Easy Process",
    description: "Streamlined documentation and digital contracts for a frictionless buying experience.",
    Icon: Clock
  },
  {
    title: "Property Insurance",
    description: "Comprehensive protection plans specifically tailored for high-value architectural assets.",
    Icon: Shield
  }
]

export function Services() {
  return (
    <section id="services" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-4xl font-bold text-secondary mb-6 tracking-tight">Our Services</h2>
          <p className="text-secondary/70 text-lg">
            We provide holistic real estate solutions designed to curate your perfect living experience with precision and care.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <ServiceCard 
              key={index}
              title={service.title}
              description={service.description}
              Icon={service.Icon}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
