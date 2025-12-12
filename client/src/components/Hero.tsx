import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Target, Rocket, BarChart3 } from "lucide-react";

const CALENDLY_URL = "https://calendly.com/eddyeeid/30min";

export default function Hero() {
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
            asChild
            data-testid="button-cta-hero"
          >
            <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
              Schedule a Consultation
            </a>
          </Button>
        </motion.div>
      </div>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
        className="mt-16 w-full max-w-4xl mx-auto px-4"
      >
        <div className="grid grid-cols-3 gap-6">
          {/* Diagnose */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="flex flex-col items-center text-center group"
          >
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#0F4C81] to-[#0F4C81]/80 flex items-center justify-center mb-4 shadow-lg group-hover:scale-105 transition-transform duration-300">
              <Target className="w-10 h-10 text-white" />
            </div>
            <h3 className="text-xl font-bold text-foreground mb-2">Diagnoze</h3>
            <p className="text-sm text-muted-foreground">Benchmark your AI visibility</p>
          </motion.div>
          
          {/* Optimize */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.7 }}
            className="flex flex-col items-center text-center group"
          >
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#FFD166] to-[#FFD166]/80 flex items-center justify-center mb-4 shadow-lg group-hover:scale-105 transition-transform duration-300">
              <Rocket className="w-10 h-10 text-[#0F4C81]" />
            </div>
            <h3 className="text-xl font-bold text-foreground mb-2">Optimize</h3>
            <p className="text-sm text-muted-foreground">Transform your digital footprint</p>
          </motion.div>
          
          {/* Monitor */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="flex flex-col items-center text-center group"
          >
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center mb-4 shadow-lg group-hover:scale-105 transition-transform duration-300">
              <BarChart3 className="w-10 h-10 text-white" />
            </div>
            <h3 className="text-xl font-bold text-foreground mb-2">Monitor</h3>
            <p className="text-sm text-muted-foreground">Track your optimization score</p>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
