import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { X, Check, Search, Network } from "lucide-react";

export default function ComparisonSection() {
  return (
    <section id="comparison" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2
            className="text-3xl sm:text-4xl font-bold text-foreground mb-4"
            data-testid="text-comparison-title"
          >
            The Evolution of Optimization
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            From ranking on lists to becoming the answer. Here's why entity optimization matters.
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
              className="p-8 bg-slate-900/50 border-slate-700/50 relative overflow-visible"
              data-testid="card-comparison-seo"
            >
              <div className="absolute -top-3 left-6">
                <span className="text-xs font-medium px-3 py-1 rounded-full bg-slate-700 text-slate-400">
                  Traditional Approach
                </span>
              </div>

              <div className="flex items-center gap-4 mb-6 mt-2">
                <div className="p-3 rounded-lg bg-slate-800">
                  <Search className="h-6 w-6 text-slate-400" />
                </div>
                <h3 className="text-xl font-semibold text-slate-400">
                  Traditional SEO
                </h3>
              </div>

              <ul className="space-y-4 text-slate-400">
                <li className="flex items-start gap-3">
                  <X className="h-5 w-5 text-red-400/60 mt-0.5 shrink-0" />
                  <span>Optimizes <span className="text-slate-300">Keywords (Strings)</span></span>
                </li>
                <li className="flex items-start gap-3">
                  <X className="h-5 w-5 text-red-400/60 mt-0.5 shrink-0" />
                  <span>You rank on a list among competitors</span>
                </li>
                <li className="flex items-start gap-3">
                  <X className="h-5 w-5 text-red-400/60 mt-0.5 shrink-0" />
                  <span>Legacy technology from 2005</span>
                </li>
              </ul>

              <div className="mt-8 pt-6 border-t border-slate-700/50">
                <p className="text-sm text-slate-500 italic">
                  "You're still playing by old rules in a new game."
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
              className="p-8 bg-slate-900/80 border-emerald-400/50 relative overflow-visible shadow-[0_0_40px_rgba(52,211,153,0.1)]"
              data-testid="card-comparison-daleel"
            >
              <div className="absolute -top-3 left-6">
                <span className="text-xs font-medium px-3 py-1 rounded-full bg-emerald-400/20 text-emerald-400 border border-emerald-400/30">
                  The Daleel Way
                </span>
              </div>

              <div className="flex items-center gap-4 mb-6 mt-2">
                <div className="p-3 rounded-lg bg-emerald-400/10">
                  <Network className="h-6 w-6 text-emerald-400" />
                </div>
                <h3 className="text-xl font-semibold text-foreground">
                  Entity Optimization
                </h3>
              </div>

              <ul className="space-y-4 text-foreground">
                <li className="flex items-start gap-3">
                  <Check className="h-5 w-5 text-emerald-400 mt-0.5 shrink-0" />
                  <span>Optimizes <span className="text-emerald-400">Entities (Things)</span></span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="h-5 w-5 text-emerald-400 mt-0.5 shrink-0" />
                  <span>You <span className="font-semibold">are</span> the answer</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="h-5 w-5 text-emerald-400 mt-0.5 shrink-0" />
                  <span>Knowledge Graph technology for LLMs</span>
                </li>
              </ul>

              <div className="mt-8 pt-6 border-t border-emerald-400/20">
                <p className="text-sm text-emerald-400/80">
                  "When AI speaks, your brand is the source of truth."
                </p>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
