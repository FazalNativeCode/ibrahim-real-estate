import Link from "next/link"

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <h2 className="text-2xl font-bold mb-4">Architectural Curator</h2>
            <p className="text-primary-foreground/80 max-w-sm">
              We provide holistic real estate solutions designed to curate your perfect living experience with precision and care.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-lg mb-4">Company</h3>
            <ul className="space-y-3">
              <li><Link href="#" className="text-primary-foreground/80 hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="#" className="text-primary-foreground/80 hover:text-white transition-colors">Services</Link></li>
              <li><Link href="#" className="text-primary-foreground/80 hover:text-white transition-colors">Projects</Link></li>
              <li><Link href="#" className="text-primary-foreground/80 hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-lg mb-4">Legal</h3>
            <ul className="space-y-3">
              <li><Link href="#" className="text-primary-foreground/80 hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link href="#" className="text-primary-foreground/80 hover:text-white transition-colors">Terms of Service</Link></li>
              <li><Link href="#" className="text-primary-foreground/80 hover:text-white transition-colors">Cookie Policy</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-primary-foreground/20 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-primary-foreground/60">
          <p>© {new Date().getFullYear()} Architectural Curator. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
