import Image from "next/image"
import img6 from "@/app/images/Aa (6).jpg"
import img1 from "@/app/images/Aa (1).jpg"
import img2 from "@/app/images/Aa (2).jpg"

const stats = [
  { label: "Satisfied Customer", value: "30+" },
  { label: "Award Winning", value: "5k+" },
  { label: "Years Experience", value: "07+" },
  { label: "Projects Delivered", value: "33+" }
]

export function About() {
  return (
    <section id="about" className="py-24 bg-secondary/5">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-accent font-bold tracking-wider text-sm uppercase mb-4 block">About Us</span>
            <h2 className="text-4xl md:text-5xl font-bold text-secondary mb-12 tracking-tight">
              Your Trusted Real Estate Advisors
            </h2>
            
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, i) => (
                <div key={i} className="bg-card p-8 rounded-2xl shadow-sm border border-border">
                  <div className="text-4xl font-bold text-primary mb-2">{stat.value}</div>
                  <div className="text-secondary/70 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4 h-[600px]">
            <div className="relative rounded-3xl overflow-hidden h-full col-span-1 shadow-lg">
              <Image 
                src={img6} 
                alt="Interior" 
                fill 
                className="object-cover"
              />
            </div>
            <div className="grid grid-rows-2 gap-4 h-full">
              <div className="relative rounded-3xl overflow-hidden shadow-lg">
                <Image 
                  src={img1} 
                  alt="House exterior" 
                  fill 
                  className="object-cover"
                />
              </div>
              <div className="relative rounded-3xl overflow-hidden shadow-lg bg-primary">
                <Image 
                  src={img2} 
                  alt="Team" 
                  fill 
                  className="object-cover opacity-80"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
