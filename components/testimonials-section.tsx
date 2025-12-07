import { Card } from "@/components/ui/card"

const testimonials = [
  {
    name: "Rajesh Kumar",
    role: "Store Manager, Electronics Retail",
    content:
      "Condenzic has completely transformed how we manage our inventory and sales. The system is intuitive and we saw immediate improvements in accuracy and efficiency.",
  },
  {
    name: "Priya Singh",
    role: "Operations Director, Garment Chain",
    content:
      "The best investment we made this year. Our team is more productive, billing mistakes have dropped significantly, and customers are happier with faster checkouts.",
  },
]

export function TestimonialsSection() {
  return (
    <section className="py-20 sm:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground text-balance">What Our Customers Say</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="p-8 border border-border/50 hover:shadow-lg transition-shadow">
              <div className="space-y-4">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <div
                      key={i}
                      className="w-5 h-5 bg-primary rounded-full flex items-center justify-center text-white text-xs"
                    >
                      ★
                    </div>
                  ))}
                </div>
                <p className="text-lg text-foreground italic leading-relaxed">"{testimonial.content}"</p>
                <div className="pt-2">
                  <p className="font-semibold text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
