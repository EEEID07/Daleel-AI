import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import KnowledgeGraph from "./KnowledgeGraph";
import { ArrowRight } from "lucide-react";

interface HeroProps {
  onCtaClick?: () => void;
}

export default function Hero({ onCtaClick }: HeroProps) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      <div className="absolute inset-0 z-0">
        <KnowledgeGraph />
        <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background/70 to-background" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground mb-6"
            data-testid="text-hero-headline"
          >
            Don't Let AI{" "}
            <span className="text-emerald-400">Hallucinate</span>{" "}
            Your Brand.
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto mb-10"
          data-testid="text-hero-subheadline"
        >
          The first <span className="text-foreground font-medium">Generative Engine Optimization (GEO)</span> agency in MENA. 
          We bridge the gap between Arabic Brands and Large Language Models.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
        >
          <Button
            size="lg"
            className="bg-emerald-500 hover:bg-emerald-600 text-white font-semibold px-8 py-6 text-lg"
            onClick={onCtaClick}
            data-testid="button-cta-hero"
          >
            Get the Reality Check
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-16 flex items-center justify-center gap-2 text-sm text-muted-foreground"
        >
          <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          Trusted by leading brands in the Gulf region
        </motion.div>
      </div>
    </section>
  );
}
