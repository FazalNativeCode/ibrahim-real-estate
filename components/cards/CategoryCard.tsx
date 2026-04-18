import Image from "next/image"

interface CategoryCardProps {
  title: string
  image: string
}

export function CategoryCard({ title, image }: CategoryCardProps) {
  return (
    <div className="group relative w-full h-80 rounded-2xl overflow-hidden cursor-pointer shadow-sm">
      <Image
        src={image}
        alt={title}
        fill
        className="object-cover transition-transform duration-500 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/40 to-transparent" />
      <div className="absolute bottom-0 left-0 p-6">
        <h3 className="text-white font-semibold text-xl">{title}</h3>
      </div>
    </div>
  )
}
