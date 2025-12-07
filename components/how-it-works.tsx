import { ArrowRight } from "lucide-react"

const steps = [
  {
    number: "01",
    title: "Onboarding & Setup",
    description: "Get started in minutes with our guided setup wizard and data migration tools.",
  },
  {
    number: "02",
    title: "Team Training",
    description: "Comprehensive training sessions to empower your team with full system knowledge.",
  },
  {
    number: "03",
    title: "Go Live",
    description: "Launch with confidence and start managing your business operations efficiently.",
  },
]

export function HowItWorks() {
  return (
    <section className="py-20 sm:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground text-balance">How It Works</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 md:gap-4">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="space-y-4">
                <div className="text-5xl font-bold text-primary/20">{step.number}</div>
                <h3 className="text-2xl font-semibold text-foreground">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{step.description}</p>
              </div>

              {index < steps.length - 1 && (
                <div className="hidden md:flex absolute top-8 -right-5 text-muted-foreground/30">
                  <ArrowRight className="w-8 h-8" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
