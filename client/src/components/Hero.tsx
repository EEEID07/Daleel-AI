import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

interface HeroProps {
  onCtaClick?: () => void;
}

export default function Hero({ onCtaClick }: HeroProps) {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-24 pb-16 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground mb-6 leading-tight"
            data-testid="text-hero-headline"
          >
            Make AI your brand's{" "}
            <span className="text-accent">
              most powerful advocate
            </span>
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
          className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10"
          data-testid="text-hero-subheadline"
        >A Generative Engine Optimization (GEO) agency helping brands in the MENA region track their presence, increase visibility, and improve the accuracy of their representation on AI search tools like ChatGPT, Perplexity, Gemini and Llama</motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
        >
          <Button
            size="lg"
            variant="default"
            className="font-semibold px-8 py-6 text-lg shadow-lg"
            onClick={onCtaClick}
            data-testid="button-cta-hero"
          >
            Schedule a Consultation
          </Button>
        </motion.div>
      </div>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
        className="mt-16 w-full max-w-5xl mx-auto px-4"
      >
        <div className="relative rounded-xl overflow-hidden border border-border shadow-2xl">
          <div className="aspect-[16/9] bg-card flex items-center justify-center">
            <div className="w-full h-full p-6">
              <div className="w-full h-full rounded-lg bg-muted/50 border border-border/50 p-6 flex flex-col">
                <div className="flex items-center gap-3 mb-6">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-rose-500/60" />
                    <div className="w-3 h-3 rounded-full bg-amber-500/60" />
                    <div className="w-3 h-3 rounded-full bg-emerald-500/60" />
                  </div>
                  <div className="flex-1 h-6 rounded bg-muted/80" />
                </div>
                
                <div className="flex gap-6 flex-1">
                  <div className="w-48 shrink-0 space-y-3">
                    <div className="h-8 rounded bg-primary/20 border border-primary/30" />
                    <div className="h-6 rounded bg-muted/60 w-3/4" />
                    <div className="h-6 rounded bg-muted/60 w-full" />
                    <div className="h-6 rounded bg-muted/60 w-2/3" />
                  </div>
                  
                  <div className="flex-1 space-y-4">
                    <div className="grid grid-cols-3 gap-4">
                      <div className="h-24 rounded-lg bg-accent/10 border border-accent/20 p-3">
                        <div className="h-3 w-16 bg-muted/60 rounded mb-2" />
                        <div className="h-8 w-12 bg-accent/40 rounded" />
                      </div>
                      <div className="h-24 rounded-lg bg-primary/10 border border-primary/20 p-3">
                        <div className="h-3 w-20 bg-muted/60 rounded mb-2" />
                        <div className="h-8 w-16 bg-primary/40 rounded" />
                      </div>
                      <div className="h-24 rounded-lg bg-accent/10 border border-accent/20 p-3">
                        <div className="h-3 w-14 bg-muted/60 rounded mb-2" />
                        <div className="h-8 w-10 bg-accent/40 rounded" />
                      </div>
                    </div>
                    
                    <div className="h-32 rounded-lg bg-muted/30 border border-border/50 p-4">
                      <div className="flex items-end gap-2 h-full">
                        {[40, 65, 45, 80, 55, 90, 70, 85, 60, 95, 75, 88].map((h, i) => (
                          <div
                            key={i}
                            className="flex-1 rounded-t bg-accent/60"
                            style={{ height: `${h}%` }}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
