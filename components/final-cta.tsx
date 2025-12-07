import { Button } from "@/components/ui/button"
import { MessageCircle } from "lucide-react"

export function FinalCTA() {
  return (
    <section className="py-20 sm:py-32 bg-gradient-to-br from-primary/5 via-background to-accent/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4 text-balance">
          Ready to Modernize Your Business?
        </h2>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
          Get a fast walkthrough and see how Condenzic fits your workflow. No credit card required.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4">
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
            className="rounded-full px-8 flex items-center justify-center gap-2 bg-transparent"
            asChild
          >
            <a href="https://wa.me/96878187197" target="_blank" rel="noopener noreferrer">
              <MessageCircle className="w-4 h-4" />
              WhatsApp Now
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
