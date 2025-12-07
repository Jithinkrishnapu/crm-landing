import { Smartphone, Shirt, ShoppingBag, Sparkles, Store, FileText, Warehouse, Pill } from "lucide-react"

const industries = [
  { name: "Electronics", icon: Smartphone },
  { name: "Garments", icon: Shirt },
  { name: "Supermarkets", icon: ShoppingBag },
  { name: "Cosmetics", icon: Sparkles },
  { name: "Mobile Shops", icon: Store },
  { name: "Building Materials", icon: FileText },
  { name: "Wholesale", icon: Warehouse },
  { name: "Medical/Pharma", icon: Pill },
]

export function IndustriesSection() {
  return (
    <section className="py-20 sm:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground text-balance">
            Perfect for Retailers of All Sizes
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {industries.map((industry, index) => {
            const Icon = industry.icon
            return (
              <div
                key={index}
                className="bg-card border border-border/50 rounded-xl p-6 text-center hover:shadow-lg hover:border-primary/30 transition-all group cursor-pointer"
              >
                <div className="flex justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Icon className="w-8 h-8 text-primary" />
                </div>
                <p className="text-sm font-medium text-foreground text-balance">{industry.name}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
