import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { TrendingDown } from "lucide-react";

interface ComparisonSectionProps {
  onCtaClick?: () => void;
}

export default function ComparisonSection({ onCtaClick }: ComparisonSectionProps) {
  return (
    <section id="why-now" className="py-24 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center w-12 h-12 rounded-full bg-accent text-accent-foreground font-bold text-lg mb-6 mx-auto">
            3
          </div>
          <h2
            className="text-3xl sm:text-4xl font-bold text-foreground mb-4"
            data-testid="text-comparison-title"
          >
            Why now
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            AI is changing how customers find you
          </p>
        </motion.div>

        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex-1"
          >
            <h3
              className="text-2xl sm:text-3xl font-bold text-foreground mb-6"
            >
              The shift is happening now
            </h3>
            
            <p className="text-lg text-muted-foreground mb-6">
              Traditional search is getting replaced. AI tools like ChatGPT, Gemini, and Mistral are rapidly changing how people in the Gulf discover brands and make decisions.
            </p>
            
            <p className="text-lg text-muted-foreground mb-8">
              If AI doesn't know your brand accurately, you're invisible to the next generation of customers.
            </p>
            
            <Button
              variant="default"
              onClick={onCtaClick}
              data-testid="button-cta-comparison"
            >
              Schedule a Consultation
            </Button>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex-1 w-full"
          >
            <div className="aspect-[4/3] rounded-xl overflow-hidden border border-border shadow-lg bg-card p-6">
              <div className="w-full h-full flex flex-col">
                <div className="flex items-center gap-2 mb-4">
                  <TrendingDown className="h-5 w-5 text-rose-500 dark:text-rose-400" />
                  <span className="text-sm text-muted-foreground">Search behavior shift</span>
                </div>
                
                <div className="flex-1 flex flex-col justify-center">
                  <div className="relative h-40">
                    <svg className="w-full h-full" viewBox="0 0 400 160" fill="none">
                      <path
                        d="M 20 140 Q 100 130 150 100 Q 200 70 250 60 Q 300 50 380 20"
                        stroke="hsl(var(--muted-foreground))"
                        strokeWidth="2"
                        strokeDasharray="6 4"
                        fill="none"
                        opacity="0.5"
                      />
                      <text x="20" y="155" fill="hsl(var(--muted-foreground))" fontSize="10">Traditional Search</text>
                      
                      <path
                        d="M 20 140 Q 100 135 150 120 Q 200 100 250 70 Q 300 40 380 15"
                        stroke="hsl(var(--accent))"
                        strokeWidth="3"
                        fill="none"
                      />
                      <text x="300" y="30" fill="hsl(var(--accent))" fontSize="10" fontWeight="600">AI Search</text>
                    </svg>
                  </div>
                  
                  <div className="mt-6 grid grid-cols-2 gap-4">
                    <div className="p-3 rounded-lg bg-muted/50 border border-border/50 text-center">
                      <div className="text-2xl font-bold text-foreground">40%</div>
                      <div className="text-xs text-muted-foreground">of Gen Z use ChatGPT for search</div>
                    </div>
                    <div className="p-3 rounded-lg bg-muted/50 border border-border/50 text-center">
                      <div className="text-2xl font-bold text-accent">2025</div>
                      <div className="text-xs text-muted-foreground">AI search becomes mainstream</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
