import { Separator } from "@/components/ui/separator";
import { Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="py-12 px-4 sm:px-6 lg:px-8 border-t border-border bg-gradient-to-t from-violet-500/5 to-transparent">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <span
              className="text-lg font-bold tracking-widest bg-gradient-to-r from-teal-400 to-cyan-400 bg-clip-text text-transparent"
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
              className="hover:text-teal-400 transition-colors"
              data-testid="link-footer-services"
            >
              Services
            </a>
            <a
              href="#comparison"
              className="hover:text-teal-400 transition-colors"
              data-testid="link-footer-tech"
            >
              Our Tech
            </a>
            <a
              href="#"
              className="hover:text-teal-400 transition-colors"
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
            <span>Made with</span>
            <Heart className="h-3 w-3 text-rose-400 fill-rose-400" />
            <span>for Arabic brands</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
