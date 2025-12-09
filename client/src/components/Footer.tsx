import { Separator } from "@/components/ui/separator";

export default function Footer() {
  return (
    <footer className="py-12 px-4 sm:px-6 lg:px-8 border-t border-border">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <span
              className="text-lg font-bold tracking-widest text-foreground"
              data-testid="text-footer-logo"
            >
              DALEEL
            </span>
            <Separator orientation="vertical" className="h-5 mx-2" />
            <span className="text-sm text-muted-foreground">
              Generative Engine Optimization
            </span>
          </div>

          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <a
              href="#services"
              className="hover:text-foreground transition-colors"
              data-testid="link-footer-services"
            >
              Services
            </a>
            <a
              href="#comparison"
              className="hover:text-foreground transition-colors"
              data-testid="link-footer-tech"
            >
              Our Tech
            </a>
            <a
              href="#"
              className="hover:text-foreground transition-colors"
              data-testid="link-footer-contact"
            >
              Contact
            </a>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border/50 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p
            className="text-sm text-muted-foreground"
            data-testid="text-footer-copyright"
          >
            © 2025 Daleel. Riyadh • Dubai
          </p>

          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-400" />
            All systems operational
          </div>
        </div>
      </div>
    </footer>
  );
}
