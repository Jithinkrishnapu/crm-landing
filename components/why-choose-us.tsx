import { Check } from "lucide-react"

const reasons = [
  "Designed from real-world store workflows",
  "Reduces billing mistakes & stock mismatches",
  "Improves team accountability",
  "Faster than traditional ERP solutions",
  "Role-based access",
  "Fully customizable",
]

export function WhyChooseUs() {
  return (
    <section id="about" className="py-20 sm:py-32 bg-accent/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground text-balance">
              Built for Real Retail Operations
            </h2>

            <div className="space-y-4">
              {reasons.map((reason, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-1">
                    <Check className="w-4 h-4 text-primary" />
                  </div>
                  <p className="text-lg text-muted-foreground">{reason}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-background border border-border/50 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="text-4xl font-bold text-primary mb-2">30%</div>
              <p className="text-muted-foreground">Faster billing compared to manual processes</p>
            </div>
            <div className="bg-background border border-border/50 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="text-4xl font-bold text-primary mb-2">95%</div>
              <p className="text-muted-foreground">Stock accuracy rate with automated tracking</p>
            </div>
            <div className="bg-background border border-border/50 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="text-4xl font-bold text-primary mb-2">99%</div>
              <p className="text-muted-foreground">System uptime with cloud infrastructure</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
