import { Card } from "@/components/ui/card"

export function ScreenshotsSection() {
  const screenshots = [
    { id: 1, src: "/1.png", alt: "CRM Dashboard Overview" },
    { id: 2, src: "/2.png", alt: "Customer Management Interface" },
    { id: 3, src: "/3.png", alt: "Analytics and Reports" },
    { id: 4, src: "/4.png", alt: "Sales Pipeline View" },
  ]

  return (
    <section className="py-20 sm:py-32 bg-accent/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground text-balance">
            A Glimpse of the CRM Interface
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore the intuitive and user-friendly interface designed for maximum productivity.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {screenshots.map((screenshot) => (
            <Card
              key={screenshot.id}
              className="bg-gradient-to-br from-primary/5 via-background to-accent/5 border border-primary/10 overflow-hidden hover:shadow-xl hover:border-primary/20 transition-all p-6"
            >
              <div className="aspect-video bg-white rounded-lg shadow-inner flex items-center justify-center overflow-hidden">
                <img
                  src={screenshot.src}
                  alt={screenshot.alt}
                  className="w-full h-full object-contain"
                />
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
