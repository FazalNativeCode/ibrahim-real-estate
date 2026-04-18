import { Hero } from "@/components/sections/Hero"
import { Categories } from "@/components/sections/Categories"
import { About } from "@/components/sections/About"
import { Services } from "@/components/sections/Services"
import { Listings } from "@/components/sections/Listings"

export default function Home() {
  return (
    <>
      <Hero />
      <Categories />
      <About />
      <Services />
      <Listings />
    </>
  )
}
