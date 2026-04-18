import Image from "next/image"
import { MapPin, Bed, Bath, Square } from "lucide-react"

interface PropertyCardProps {
  title: string
  location: string
  price: string
  beds: number
  baths: number
  sqft: number
  image: string
  tag?: string
}

export function PropertyCard({ title, location, price, beds, baths, sqft, image, tag }: PropertyCardProps) {
  return (
    <div className="flex flex-col rounded-2xl bg-card border border-border shadow-sm overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <div className="relative h-64 w-full">
        <Image src={image} alt={title} fill className="object-cover" />
        {tag && (
          <div className="absolute top-4 left-4 bg-white/90 text-primary text-xs font-bold px-3 py-1 rounded-full backdrop-blur-sm">
            {tag}
          </div>
        )}
        <div className="absolute bottom-4 right-4 bg-primary text-white font-bold px-4 py-2 rounded-xl shadow-lg">
          {price}
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-secondary mb-2">{title}</h3>
        <div className="flex items-center text-secondary/60 mb-6 text-sm">
          <MapPin className="w-4 h-4 mr-1" />
          {location}
        </div>
        <div className="grid grid-cols-3 gap-4 pt-4 border-t border-border/50 text-sm font-medium text-secondary/80">
          <div className="flex items-center gap-2">
            <Bed className="w-4 h-4 text-accent" />
            {beds} Beds
          </div>
          <div className="flex items-center gap-2">
            <Bath className="w-4 h-4 text-accent" />
            {baths} Baths
          </div>
          <div className="flex items-center gap-2">
            <Square className="w-4 h-4 text-accent" />
            {sqft} sqft
          </div>
        </div>
      </div>
    </div>
  )
}
