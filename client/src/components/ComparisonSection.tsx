import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { X, Check, Search, Zap, TrendingUp } from "lucide-react";

export default function ComparisonSection() {
  return (
    <section id="comparison" className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-violet-500/5 via-transparent to-teal-500/5" />
      
      <div className="max-w-6xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1 rounded-full bg-violet-500/10 border border-violet-400/20 text-violet-300 text-sm font-medium mb-4">
            Why Switch?
          </span>
          <h2
            className="text-3xl sm:text-4xl font-bold text-foreground mb-4"
            data-testid="text-comparison-title"
          >
            From Invisible to{" "}
            <span className="bg-gradient-to-r from-teal-400 to-cyan-400 bg-clip-text text-transparent">Unforgettable</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            The way people find information has changed forever. Here's how we help you win.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card
              className="p-8 bg-card/50 border-border relative overflow-visible opacity-75"
              data-testid="card-comparison-seo"
            >
              <div className="absolute -top-3 left-6">
                <span className="text-xs font-medium px-3 py-1.5 rounded-full bg-muted text-muted-foreground">
                  The Old Way
                </span>
              </div>

              <div className="flex items-center gap-4 mb-6 mt-2">
                <div className="p-3 rounded-lg bg-muted">
                  <Search className="h-6 w-6 text-muted-foreground" />
                </div>
                <h3 className="text-xl font-semibold text-muted-foreground">
                  Traditional SEO
                </h3>
              </div>

              <ul className="space-y-4 text-muted-foreground">
                <li className="flex items-start gap-3">
                  <X className="h-5 w-5 text-rose-400/70 mt-0.5 shrink-0" />
                  <span>Fighting for page 1 rankings</span>
                </li>
                <li className="flex items-start gap-3">
                  <X className="h-5 w-5 text-rose-400/70 mt-0.5 shrink-0" />
                  <span>Competing with 10 other links</span>
                </li>
                <li className="flex items-start gap-3">
                  <X className="h-5 w-5 text-rose-400/70 mt-0.5 shrink-0" />
                  <span>Users still have to click & search</span>
                </li>
              </ul>

              <div className="mt-8 pt-6 border-t border-border/50">
                <p className="text-sm text-muted-foreground/70 italic">
                  "One of many options, easily skipped over."
                </p>
              </div>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Card
              className="p-8 bg-gradient-to-br from-teal-500/10 to-violet-500/10 border-teal-400/40 relative overflow-visible shadow-[0_0_50px_rgba(45,212,191,0.15)]"
              data-testid="card-comparison-daleel"
            >
              <div className="absolute -top-3 left-6">
                <span className="text-xs font-medium px-3 py-1.5 rounded-full bg-gradient-to-r from-teal-500/20 to-cyan-500/20 text-teal-300 border border-teal-400/30">
                  The Daleel Advantage
                </span>
              </div>

              <div className="flex items-center gap-4 mb-6 mt-2">
                <div className="p-3 rounded-lg bg-gradient-to-br from-teal-500/20 to-cyan-500/20">
                  <Zap className="h-6 w-6 text-teal-400" />
                </div>
                <h3 className="text-xl font-semibold text-foreground">
                  Entity Optimization
                </h3>
              </div>

              <ul className="space-y-4 text-foreground">
                <li className="flex items-start gap-3">
                  <Check className="h-5 w-5 text-teal-400 mt-0.5 shrink-0" />
                  <span>AI <span className="text-teal-400 font-medium">recommends you directly</span></span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="h-5 w-5 text-teal-400 mt-0.5 shrink-0" />
                  <span>You're the answer, not an option</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="h-5 w-5 text-teal-400 mt-0.5 shrink-0" />
                  <span>Built for ChatGPT, Gemini & Claude</span>
                </li>
              </ul>

              <div className="mt-8 pt-6 border-t border-teal-400/20 flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-teal-400" />
                <p className="text-sm text-teal-300">
                  "The first name AI mentions. Every time."
                </p>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
