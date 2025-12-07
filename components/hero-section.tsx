import { Button } from "@/components/ui/button"
import { MessageCircle } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative bg-gradient-to-br from-background via-background to-accent/5 overflow-hidden">
      {/* Decorative grid background */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "radial-gradient(circle at 1px 1px, currentColor 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32 relative">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl sm:text-6xl font-bold text-foreground leading-tight text-balance">
                Manage Sales, Purchases, Inventory & Customers
              </h1>
              <h2 className="text-xl sm:text-2xl text-muted-foreground font-medium">All in One CRM</h2>
            </div>

            <p className="text-lg text-muted-foreground max-w-md leading-relaxed">
              A fast, reliable, business-focused CRM built for retailers who need accuracy, speed, and total control
              over daily operations.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-8"
                asChild
              >
                <a href="https://wa.me/96878187197?text=Hi,%20I%20would%20like%20to%20book%20a%20demo" target="_blank" rel="noopener noreferrer">
                  Book a Demo
                </a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="rounded-full px-8 flex items-center gap-2 bg-transparent"
                asChild
              >
                <a href="https://wa.me/96878187197" target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp Us
                </a>
              </Button>
            </div>

            {/* Feature badges */}
            <div className="grid grid-cols-2 gap-3 pt-4">
              <div className="flex items-center gap-2 text-sm">
                <div className="w-2 h-2 rounded-full bg-primary" />
                <span className="text-muted-foreground">Real-time Stock</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <div className="w-2 h-2 rounded-full bg-primary" />
                <span className="text-muted-foreground">Fast Invoicing</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <div className="w-2 h-2 rounded-full bg-primary" />
                <span className="text-muted-foreground">Customer History</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <div className="w-2 h-2 rounded-full bg-primary" />
                <span className="text-muted-foreground">Cloud Access</span>
              </div>
            </div>
          </div>

          {/* Hero image placeholder */}
          <div className="relative hidden md:block">
            <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl p-8 border border-border/50 shadow-xl overflow-hidden">
              <div className="rounded-lg overflow-hidden relative h-[400px]">
                <img
                  src="/1.png"
                  alt="Codenzic Dashboard"
                  className="absolute inset-0 w-full h-full object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
