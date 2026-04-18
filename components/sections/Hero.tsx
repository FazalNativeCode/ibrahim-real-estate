import { Search } from "lucide-react"
import { Button } from "../ui/Button"
import heroBg from "@/app/images/Aa (1).jpg"

export function Hero() {
  return (
    <section className="relative mt-16 pt-12 pb-10 min-h-[85vh] flex items-center justify-center px-4">
      <div className="absolute inset-0 z-0 m-4 md:m-8 rounded-[3rem] overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('${heroBg.src}')` }}
        />
        <div className="absolute inset-0 bg-primary/40 mix-blend-multiply" />
      </div>
      
      <div className="relative z-10 w-full max-w-4xl mx-auto text-center">
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 tracking-tight drop-shadow-lg">
          Find Your Properties
        </h1>
        
        <div className="bg-white p-2 rounded-full flex items-center shadow-2xl max-w-2xl mx-auto">
          <div className="flex-1 flex items-center px-6">
            <Search className="w-5 h-5 text-secondary/50 mr-3" />
            <input 
              type="text" 
              placeholder="Find your property..." 
              className="w-full bg-transparent border-none outline-none text-secondary placeholder:text-secondary/50 h-14 font-medium"
            />
          </div>
          <Button size="lg" className="rounded-full shadow-lg h-14">
            Search Now
          </Button>
        </div>
      </div>
    </section>
  )
}
