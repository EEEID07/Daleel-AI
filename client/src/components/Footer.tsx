export default function Footer() {
  return (
    <footer className="py-12 px-4 sm:px-6 lg:px-8 border-t border-border">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <span
              className="text-lg font-bold tracking-wide text-foreground"
              data-testid="text-footer-logo"
            >
              daleel
            </span>
            <span className="text-sm text-muted-foreground">
              MENA's First GEO Agency
            </span>
          </div>

          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <a
              href="#services"
              className="hover:text-foreground transition-colors"
              data-testid="link-footer-services"
            >
              How it works
            </a>
            <a
              href="#comparison"
              className="hover:text-foreground transition-colors"
              data-testid="link-footer-tech"
            >
              Why now
            </a>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border/50 text-center sm:text-left">
          <p
            className="text-sm text-muted-foreground"
            data-testid="text-footer-copyright"
          >
            © 2025 Daleel. Riyadh • Dubai
          </p>
        </div>
      </div>
    </footer>
  );
}
