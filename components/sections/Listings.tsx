import { PropertyCard } from "../cards/PropertyCard"
import { ArrowRight } from "lucide-react"
import img3 from "@/app/images/Aa (3).jpg"
import img4 from "@/app/images/Aa (4).jpg"
import img5 from "@/app/images/Aa (5).jpg"
import img6 from "@/app/images/Aa (6).jpg"

const properties = [
  {
    title: "Skyper Pool Apartment",
    location: "Downtown Metropolis, NY",
    price: "$1,250,000",
    beds: 3,
    baths: 2,
    sqft: 1850,
    image: img3.src,
    tag: "FEATURED"
  },
  {
    title: "Cedar Residence",
    location: "Aspen Valley, CO",
    price: "$890,000",
    beds: 4,
    baths: 3,
    sqft: 2400,
    image: img4.src,
    tag: "NEW"
  },
  {
    title: "Lakeside Apartment",
    location: "Lake Tahoe, NV",
    price: "$1,150,000",
    beds: 3,
    baths: 2,
    sqft: 1500,
    image: img5.src
  },
  {
    title: "Geometric Urban Loft",
    location: "Brooklyn Heights, NY",
    price: "$2,450,000",
    beds: 2,
    baths: 2,
    sqft: 2100,
    image: img6.src,
    tag: "PREMIUM"
  }
]

export function Listings() {
  return (
    <section id="listings" className="py-24 bg-secondary/5">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <span className="text-accent font-bold tracking-wider text-sm uppercase mb-4 block">Curated Listings</span>
            <h2 className="text-4xl font-bold text-secondary tracking-tight">Discover Your Perfect<br/>Property Match</h2>
          </div>
          <a href="#" className="flex items-center text-primary font-semibold hover:text-accent transition-colors mt-6 md:mt-0">
            View All Properties <ArrowRight className="ml-2 w-5 h-5" />
          </a>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {properties.map((property, index) => (
            <PropertyCard key={index} {...property} />
          ))}
        </div>
      </div>
    </section>
  )
}
