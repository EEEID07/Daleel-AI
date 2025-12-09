import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import KnowledgeGraph from "./KnowledgeGraph";
import { ArrowRight, Sparkles } from "lucide-react";

interface HeroProps {
  onCtaClick?: () => void;
}

export default function Hero({ onCtaClick }: HeroProps) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-violet-600/20 via-background to-teal-500/20" />
        <KnowledgeGraph />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/30 to-background" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-teal-500/20 to-violet-500/20 border border-teal-400/30 mb-8">
            <Sparkles className="h-4 w-4 text-teal-400" />
            <span className="text-sm font-medium text-teal-300">MENA's First GEO Agency</span>
          </div>
          
          <h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground mb-6"
            data-testid="text-hero-headline"
          >
            Make AI{" "}
            <span className="bg-gradient-to-r from-teal-400 via-cyan-400 to-violet-400 bg-clip-text text-transparent">Love</span>{" "}
            Your Brand
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto mb-10"
          data-testid="text-hero-subheadline"
        >
          We help Arabic brands become the{" "}
          <span className="text-foreground font-medium">trusted source</span> for ChatGPT, Gemini, and Claude. 
          Stop being hallucinated. Start being recommended.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button
            size="lg"
            className="bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 text-white font-semibold px-8 py-6 text-lg shadow-lg shadow-teal-500/25"
            onClick={onCtaClick}
            data-testid="button-cta-hero"
          >
            Get Your Free AI Audit
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-violet-400/50 text-violet-300 hover:bg-violet-400/10 px-8 py-6 text-lg"
            onClick={onCtaClick}
            data-testid="button-secondary-hero"
          >
            See How It Works
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-16 flex items-center justify-center gap-2 text-sm text-muted-foreground"
        >
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
            Trusted by 50+ leading brands across the Gulf
          </span>
        </motion.div>
      </div>
    </section>
  );
}
