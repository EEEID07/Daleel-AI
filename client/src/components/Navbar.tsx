import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import logoImage from "@assets/Gemini_Generated_Image_esd0axesd0axesd0_1765555388877.png";

import Gemini_Generated_Image_sog0pzsog0pzsog0 from "@assets/Gemini_Generated_Image_sog0pzsog0pzsog0.png";

import Gemini_Generated_Image_esd0axesd0axesd0 from "@assets/Gemini_Generated_Image_esd0axesd0axesd0.png";

interface NavbarProps {
  onCtaClick?: () => void;
}

export default function Navbar({ onCtaClick }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: "How it works", href: "#services" },
    { label: "Why now", href: "#comparison" },
  ];

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-accent text-accent-foreground border-b border-accent/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 h-16">
          <a
            href="#"
            className="flex items-center"
            data-testid="link-logo"
          >
            <img 
              src={Gemini_Generated_Image_esd0axesd0axesd0} 
              alt="Daleel.AI" 
              className="h-10 w-auto brightness-0 invert"
            />
          </a>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="text-sm text-accent-foreground/80 hover:text-accent-foreground transition-colors"
                data-testid={`link-nav-${link.label.toLowerCase().replace(/\s/g, "-")}`}
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="hidden md:block">
            <Button
              variant="default"
              onClick={onCtaClick}
              data-testid="button-cta-nav"
            >
              Get a demo
            </Button>
          </div>

          <Button
            variant="ghost"
            size="icon"
            className="md:hidden text-accent-foreground hover:bg-accent-foreground/10"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-testid="button-mobile-menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-accent border-b border-accent/80"
          >
            <div className="px-4 py-4 space-y-3">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className="block w-full text-left text-sm text-accent-foreground/80 hover:text-accent-foreground transition-colors py-2"
                  data-testid={`link-mobile-nav-${link.label.toLowerCase().replace(/\s/g, "-")}`}
                >
                  {link.label}
                </button>
              ))}
              <Button
                variant="default"
                className="w-full"
                onClick={onCtaClick}
                data-testid="button-cta-mobile"
              >
                Get a demo
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
