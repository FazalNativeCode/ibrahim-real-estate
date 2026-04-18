import Link from "next/link"
import { Button } from "../ui/Button"

export function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold text-primary tracking-tight">
          Architectural Curator
        </Link>
        <div className="hidden md:flex gap-8 items-center text-sm font-medium text-foreground">
          <Link href="#listings" className="hover:text-accent transition-colors">Listings</Link>
          <Link href="#about" className="hover:text-accent transition-colors">About</Link>
          <Link href="#services" className="hover:text-accent transition-colors">Services</Link>
          <Link href="#projects" className="hover:text-accent transition-colors">Projects</Link>
        </div>
        <Button className="hidden md:inline-flex">Contact Us</Button>
      </div>
    </nav>
  )
}
