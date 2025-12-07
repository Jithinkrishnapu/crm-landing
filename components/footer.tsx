export function Footer() {
  return (
    <footer className="bg-card border-t border-border py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div className="space-y-2">
            <div className="mb-4">
              <div className="bg-black rounded-lg px-4 py-2 inline-block">
                <img src="/codenzic.png" alt="Codenzic Logo" className="h-10 w-auto" />
              </div>
            </div>
            <p className="text-sm text-muted-foreground">Retail CRM Suite</p>
          </div>

          <div className="space-y-3">
            <h4 className="font-semibold text-foreground">Quick Links</h4>
            <div className="space-y-2 text-sm">
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                Features
              </a>
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors block">
                Pricing
              </a>
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors block">
                About
              </a>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="font-semibold text-foreground">Legal</h4>
            <div className="space-y-2 text-sm">
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors block">
                Terms of Service
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-8 space-y-2 text-sm text-muted-foreground">
          <p>© 2025 Condenzic. All rights reserved.</p>
          <div className="flex flex-col sm:flex-row sm:gap-4">
            <p>Email: info@condenzic.com</p>
            <p>
              WhatsApp:{" "}
              <a href="https://wa.me/96878187197" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">
                +968 7818 7197
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
