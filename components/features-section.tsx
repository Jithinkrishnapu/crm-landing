import { Card } from "@/components/ui/card"
import { ShoppingCart, Users, Package, Boxes, UndoDot as UndoRedo2, TrendingUp } from "lucide-react"

const features = [
  {
    icon: ShoppingCart,
    title: "Sales Management",
    description: "Track and manage all sales transactions with real-time updates and detailed analytics.",
  },
  {
    icon: Users,
    title: "Customer CRM",
    description: "Maintain complete customer profiles with purchase history and interaction records.",
  },
  {
    icon: Package,
    title: "Purchase Management",
    description: "Streamline vendor management and purchase orders for efficient procurement.",
  },
  {
    icon: Boxes,
    title: "Inventory Control",
    description: "Monitor stock levels, manage warehouses, and prevent stockouts automatically.",
  },
  {
    icon: UndoRedo2,
    title: "Returns & Adjustments",
    description: "Handle returns, exchanges, and inventory adjustments with complete traceability.",
  },
  {
    icon: TrendingUp,
    title: "Dashboard & Reports",
    description: "Comprehensive analytics and customizable reports for informed decision-making.",
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="py-20 sm:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground text-balance">
            Everything You Need to Run Your Business Smoothly
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Card
                key={index}
                className="p-6 border border-border/50 hover:border-primary/30 hover:shadow-lg transition-all group"
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
                </div>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
