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
            <div className="rounded-xl border border-border shadow-lg bg-card p-8">
              <div className="w-full flex flex-col">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2">
                    <TrendingDown className="h-5 w-5 text-[#0F4C81]" />
                    <span className="text-sm font-medium text-foreground">Search Market Share Projection</span>
                  </div>
                  {/* Legend */}
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-gray-400"></div>
                      <span className="text-xs text-muted-foreground">Traditional</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-[#0F4C81]"></div>
                      <span className="text-xs text-[#0F4C81] font-medium">AI Search</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex-1 flex flex-col justify-center">
                  <div className="relative h-56">
                    <svg className="w-full h-full" viewBox="0 0 400 220" fill="none">
                      {/* Grid lines */}
                      <path d="M 50 40 L 360 40" stroke="hsl(var(--border))" strokeWidth="1" opacity="0.3" />
                      <path d="M 50 80 L 360 80" stroke="hsl(var(--border))" strokeWidth="1" opacity="0.3" />
                      <path d="M 50 120 L 360 120" stroke="hsl(var(--border))" strokeWidth="1" opacity="0.3" />
                      <path d="M 50 160 L 360 160" stroke="hsl(var(--border))" strokeWidth="1" opacity="0.3" />
                      
                      {/* X-axis labels */}
                      <text x="70" y="185" fill="hsl(var(--muted-foreground))" fontSize="12" fontWeight="500" textAnchor="middle">2024</text>
                      <text x="165" y="185" fill="hsl(var(--muted-foreground))" fontSize="12" fontWeight="500" textAnchor="middle">2026</text>
                      <text x="260" y="185" fill="hsl(var(--muted-foreground))" fontSize="12" fontWeight="500" textAnchor="middle">2028</text>
                      <text x="355" y="185" fill="hsl(var(--muted-foreground))" fontSize="12" fontWeight="500" textAnchor="middle">2030</text>
                      
                      {/* Area fill for AI Search */}
                      <path
                        d="M 70 148 L 165 125 L 260 86 L 355 60 L 355 170 L 70 170 Z"
                        fill="#0F4C81"
                        opacity="0.1"
                      />
                      
                      {/* Traditional Search line (90% -> 71% -> 48% -> 30%) - Grey */}
                      <path
                        d="M 70 52 L 165 75 L 260 98 L 355 122"
                        stroke="#9CA3AF"
                        strokeWidth="3"
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      {/* Traditional Search data points and labels */}
                      <circle cx="70" cy="52" r="6" fill="#9CA3AF" />
                      <text x="70" y="38" fill="#6B7280" fontSize="11" fontWeight="600" textAnchor="middle">90%</text>
                      <circle cx="165" cy="75" r="6" fill="#9CA3AF" />
                      <text x="165" y="61" fill="#6B7280" fontSize="11" fontWeight="600" textAnchor="middle">71%</text>
                      <circle cx="260" cy="98" r="6" fill="#9CA3AF" />
                      <text x="280" y="98" fill="#6B7280" fontSize="11" fontWeight="600" textAnchor="start">48%</text>
                      <circle cx="355" cy="122" r="6" fill="#9CA3AF" />
                      <text x="355" y="138" fill="#6B7280" fontSize="11" fontWeight="600" textAnchor="middle">30%</text>
                      
                      {/* AI Search line (10% -> 29% -> 52% -> 70%) - Blue */}
                      <path
                        d="M 70 148 L 165 125 L 260 86 L 355 60"
                        stroke="#0F4C81"
                        strokeWidth="3"
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      {/* AI Search data points and labels */}
                      <circle cx="70" cy="148" r="6" fill="#0F4C81" />
                      <text x="70" y="164" fill="#0F4C81" fontSize="11" fontWeight="600" textAnchor="middle">10%</text>
                      <circle cx="165" cy="125" r="6" fill="#0F4C81" />
                      <text x="165" y="141" fill="#0F4C81" fontSize="11" fontWeight="600" textAnchor="middle">29%</text>
                      <circle cx="260" cy="86" r="6" fill="#0F4C81" />
                      <text x="240" y="80" fill="#0F4C81" fontSize="11" fontWeight="600" textAnchor="end">52%</text>
                      <circle cx="355" cy="60" r="6" fill="#0F4C81" />
                      <text x="355" y="46" fill="#0F4C81" fontSize="11" fontWeight="600" textAnchor="middle">70%</text>
                      
                      {/* Intersection point (around 2027, ~50%) */}
                      <circle cx="212" cy="92" r="8" fill="#FFD166" stroke="white" strokeWidth="3" />
                    </svg>
                  </div>
                  
                  {/* Callout badge */}
                  <div className="mt-2 flex justify-center">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#0F4C81] to-[#1a6bb8] text-white shadow-lg">
                      <div className="w-2 h-2 rounded-full bg-[#FFD166] animate-pulse"></div>
                      <span className="text-sm font-semibold">AI Search overtakes Traditional Search in 2027</span>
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
