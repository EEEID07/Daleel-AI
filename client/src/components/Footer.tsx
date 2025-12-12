import logoImage from "@assets/Gemini_Generated_Image_5j8i5r5j8i5r5j8i_1765557423032.png";

export default function Footer() {
  return (
    <footer className="py-12 px-4 sm:px-6 lg:px-8 bg-accent text-accent-foreground">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <img 
              src={logoImage} 
              alt="Daleel.AI" 
              className="h-10 w-auto rounded"
              data-testid="img-footer-logo"
            />
            <span className="text-sm text-accent-foreground/80">
              MENA's First GEO Agency
            </span>
          </div>

          <div className="flex items-center gap-6 text-sm text-accent-foreground/80">
            <a
              href="#how-we-help"
              className="hover:text-accent-foreground transition-colors"
              data-testid="link-footer-how-we-help"
            >
              How we help
            </a>
            <a
              href="#geo-vs-seo"
              className="hover:text-accent-foreground transition-colors"
              data-testid="link-footer-geo-vs-seo"
            >
              GEO vs. SEO
            </a>
            <a
              href="#why-now"
              className="hover:text-accent-foreground transition-colors"
              data-testid="link-footer-why-now"
            >
              Why now
            </a>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-accent-foreground/20 text-center sm:text-left">
          <p
            className="text-sm text-accent-foreground/70"
            data-testid="text-footer-copyright"
          >
            © 2025 Daleel. Riyadh • Dubai
          </p>
        </div>
      </div>
    </footer>
  );
}
