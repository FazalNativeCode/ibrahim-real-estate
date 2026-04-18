import { CategoryCard } from "../cards/CategoryCard"
import img2 from "@/app/images/Aa (2).jpg"
import img3 from "@/app/images/Aa (3).jpg"
import img4 from "@/app/images/Aa (4).jpg"
import img5 from "@/app/images/Aa (5).jpg"

const categories = [
  {
    title: "Duplex & Triplex",
    image: img2.src
  },
  {
    title: "Apartment & Units",
    image: img3.src
  },
  {
    title: "Multistorey Buildings",
    image: img4.src
  },
  {
    title: "Modern Architecture",
    image: img5.src
  }
]

export function Categories() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <CategoryCard key={index} title={category.title} image={category.image} />
          ))}
        </div>
      </div>
    </section>
  )
}
