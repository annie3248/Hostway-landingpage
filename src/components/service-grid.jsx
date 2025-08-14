import { Button } from "@/components/ui/button"

const services = [
  { name: "Website Builder", featured: false },
  { name: "Website Design Services", featured: true },
  { name: "Web Hosting", featured: false },
  { name: "Business Email", featured: true },
  { name: "Microsoft 365", featured: false },
  { name: "Microsoft Exchange", featured: true },
  { name: "Domains", featured: false },
  { name: "Marketing", featured: true },
  { name: "eCommerce", featured: false },
]

export function ServiceGrid() {
  return (
    <div className="grid grid-cols-3 gap-4 max-w-2xl">
      {services.map((service) => (
        <Button
          key={service.name}
          variant="outline"
          className={`h-20 px-4 text-sm font-medium transition-colors text-center leading-tight ${
            service.featured
              ? "border-orange-400 text-gray-700 hover:border-orange-500 hover:bg-orange-50"
              : "border-gray-300 text-gray-700 hover:border-gray-400 hover:bg-gray-50"
          }`}
        >
          {service.name}
        </Button>
      ))}
    </div>
  )
}
