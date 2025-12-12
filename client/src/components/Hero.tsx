import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Target, Rocket, BarChart3 } from "lucide-react";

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
        >A Generative Engine Optimization (GEO) agency helping brands in the MENA region track their presence, increase visibility, and improve the accuracy of their representation on AI search tools like ChatGPT, Perplexity and Gemini</motion.p>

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
            <div className="w-full h-full p-8 flex items-center justify-center">
              <div className="grid grid-cols-3 gap-8 w-full max-w-3xl">
                {/* Diagnose */}
                <div className="flex flex-col items-center text-center p-6 rounded-xl bg-[#0F4C81]/10 border border-[#0F4C81]/30">
                  <div className="w-16 h-16 rounded-full bg-[#0F4C81] flex items-center justify-center mb-4">
                    <Target className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-2">Diagnose</h3>
                  <p className="text-sm text-muted-foreground">Benchmark your AI visibility</p>
                </div>
                
                {/* Optimize */}
                <div className="flex flex-col items-center text-center p-6 rounded-xl bg-[#FFD166]/10 border border-[#FFD166]/30">
                  <div className="w-16 h-16 rounded-full bg-[#FFD166] flex items-center justify-center mb-4">
                    <Rocket className="w-8 h-8 text-[#0F4C81]" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-2">Optimize</h3>
                  <p className="text-sm text-muted-foreground">Transform your digital footprint</p>
                </div>
                
                {/* Monitor */}
                <div className="flex flex-col items-center text-center p-6 rounded-xl bg-emerald-500/10 border border-emerald-500/30">
                  <div className="w-16 h-16 rounded-full bg-emerald-500 flex items-center justify-center mb-4">
                    <BarChart3 className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-2">Monitor</h3>
                  <p className="text-sm text-muted-foreground">Track your optimization score</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
