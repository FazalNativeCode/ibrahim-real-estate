import { LucideIcon } from "lucide-react"
import { Card, CardContent } from "../ui/Card"

interface ServiceCardProps {
  title: string
  description: string
  Icon: LucideIcon
}

export function ServiceCard({ title, description, Icon }: ServiceCardProps) {
  return (
    <Card className="border-none bg-accent/5 hover:bg-card transition-colors shadow-none hover:shadow-xl duration-300">
      <CardContent className="pt-6">
        <div className="w-14 h-14 rounded-2xl bg-primary text-primary-foreground flex items-center justify-center mb-6">
          <Icon className="w-6 h-6" />
        </div>
        <h3 className="text-xl font-bold mb-3 text-secondary">{title}</h3>
        <p className="text-secondary/70 leading-relaxed">
          {description}
        </p>
      </CardContent>
    </Card>
  )
}
