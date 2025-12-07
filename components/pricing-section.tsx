import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Check } from "lucide-react"

const plans = [
  {
    name: "Starter",
    description: "For small businesses starting their digital transformation",
    features: ["Full CRM access", "Unlimited billing", "Stock management", "Customer CRM"],
  },
  {
    name: "Business",
    description: "For growing retailers with multiple team members",
    features: ["Everything in Starter", "Multi-user support", "Advanced reports", "Priority support"],
    highlighted: true,
  },
  {
    name: "Enterprise",
    description: "For large-scale operations with advanced needs",
    features: ["Custom integrations", "Multi-branch support", "Dedicated support", "API access"],
  },
]

export function PricingSection() {
  return (
    <section id="pricing" className="py-20 sm:py-32 bg-accent/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground text-balance">Simple, Transparent Pricing</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Choose the plan that fits your business needs.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {plans.map((plan, index) => (
            <Card
              key={index}
              className={`p-8 border transition-all ${plan.highlighted ? "border-primary shadow-xl md:scale-105" : "border-border/50 hover:shadow-lg"}`}
            >
              <div className="space-y-6">
                <div>
                  <h3 className="text-2xl font-bold text-foreground mb-2">{plan.name}</h3>
                  <p className="text-sm text-muted-foreground">{plan.description}</p>
                </div>

                <ul className="space-y-3">
                  {plan.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-center gap-2">
                      <Check className="w-5 h-5 text-primary flex-shrink-0" />
                      <span className="text-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  className={`w-full rounded-lg ${plan.highlighted ? "bg-primary text-primary-foreground hover:bg-primary/90" : "border border-border hover:bg-accent/50"}`}
                  asChild
                >
                  <a href={`https://wa.me/96878187197?text=Hi,%20I'm%20interested%20in%20the%20${plan.name}%20plan`} target="_blank" rel="noopener noreferrer">
                    {plan.highlighted ? "Get Started" : "Learn More"}
                  </a>
                </Button>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">Need a custom plan?</p>
          <Button variant="outline" asChild>
            <a href="https://wa.me/96878187197?text=Hi,%20I%20need%20a%20custom%20plan" target="_blank" rel="noopener noreferrer">
              Contact for Pricing
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
