import { motion } from "framer-motion";
import { TrendingDown } from "lucide-react";

export default function ComparisonSection() {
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
            
            <p className="text-lg text-muted-foreground mb-6">Traditional search is getting replaced. AI tools are rapidly changing how people in MENA discover brands and make decisions.</p>
            
            <p className="text-lg text-muted-foreground mb-8">
              If AI doesn't know your brand accurately, you're invisible to the next generation of customers.
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex-1 w-full"
          >
            <div className="rounded-xl overflow-hidden border border-border shadow-lg bg-card p-6">
              <div className="w-full flex flex-col">
                <div className="flex items-center gap-2 mb-4">
                  <TrendingDown className="h-5 w-5 text-rose-500 dark:text-rose-400" />
                  <span className="text-sm text-muted-foreground">Search market share projection</span>
                </div>
                
                <div className="flex-1 flex flex-col justify-center">
                  <div className="relative h-48">
                    <svg className="w-full h-full" viewBox="0 0 400 200" fill="none">
                      {/* Y-axis labels */}
                      <text x="8" y="25" fill="hsl(var(--muted-foreground))" fontSize="10">100%</text>
                      <text x="12" y="75" fill="hsl(var(--muted-foreground))" fontSize="10">50%</text>
                      <text x="16" y="125" fill="hsl(var(--muted-foreground))" fontSize="10">0%</text>
                      
                      {/* X-axis labels */}
                      <text x="50" y="145" fill="hsl(var(--muted-foreground))" fontSize="10">2024</text>
                      <text x="140" y="145" fill="hsl(var(--muted-foreground))" fontSize="10">2026</text>
                      <text x="230" y="145" fill="hsl(var(--muted-foreground))" fontSize="10">2028</text>
                      <text x="320" y="145" fill="hsl(var(--muted-foreground))" fontSize="10">2030</text>
                      
                      {/* Traditional Search line (90% -> 71% -> 48% -> 30%) */}
                      <path
                        d="M 60 29 L 150 54 L 240 77 L 330 95"
                        stroke="hsl(var(--muted-foreground))"
                        strokeWidth="2.5"
                        strokeDasharray="6 4"
                        fill="none"
                        opacity="0.7"
                      />
                      <circle cx="60" cy="29" r="4" fill="hsl(var(--muted-foreground))" opacity="0.7" />
                      <circle cx="150" cy="54" r="4" fill="hsl(var(--muted-foreground))" opacity="0.7" />
                      <circle cx="240" cy="77" r="4" fill="hsl(var(--muted-foreground))" opacity="0.7" />
                      <circle cx="330" cy="95" r="4" fill="hsl(var(--muted-foreground))" opacity="0.7" />
                      
                      {/* AI Search line (10% -> 29% -> 52% -> 70%) */}
                      <path
                        d="M 60 111 L 150 96 L 240 73 L 330 55"
                        stroke="hsl(var(--accent))"
                        strokeWidth="3"
                        fill="none"
                      />
                      <circle cx="60" cy="111" r="4" fill="hsl(var(--accent))" />
                      <circle cx="150" cy="96" r="4" fill="hsl(var(--accent))" />
                      <circle cx="240" cy="73" r="4" fill="hsl(var(--accent))" />
                      <circle cx="330" cy="55" r="4" fill="hsl(var(--accent))" />
                      
                      {/* Intersection point callout (around 2027, ~50%) */}
                      <circle cx="195" cy="75" r="6" fill="hsl(var(--accent))" stroke="hsl(var(--background))" strokeWidth="2" />
                      
                      {/* Callout box */}
                      <rect x="115" y="160" width="170" height="28" rx="4" fill="hsl(var(--accent))" />
                      <text x="200" y="178" fill="hsl(var(--accent-foreground))" fontSize="10" fontWeight="600" textAnchor="middle">AI Search overtakes Traditional Search</text>
                      
                      {/* Callout line */}
                      <path d="M 195 81 L 195 160" stroke="hsl(var(--accent))" strokeWidth="1.5" strokeDasharray="3 2" />
                    </svg>
                  </div>
                  
                  {/* Legend */}
                  <div className="mt-4 flex items-center justify-center gap-6">
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-0.5 bg-muted-foreground opacity-70" style={{ borderStyle: 'dashed' }}></div>
                      <span className="text-xs text-muted-foreground">Traditional Search</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-0.5 bg-accent"></div>
                      <span className="text-xs text-accent font-medium">AI Search</span>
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
