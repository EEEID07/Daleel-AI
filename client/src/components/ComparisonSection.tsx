import { motion, useScroll, useTransform } from "framer-motion";
import { TrendingUp } from "lucide-react";
import { useRef } from "react";

export default function ComparisonSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });
  
  const y = useTransform(scrollYProgress, [0, 1], [50, -50]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <section ref={sectionRef} id="why-now" className="py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <motion.div className="max-w-6xl mx-auto" style={{ y, opacity }}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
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
                <div className="flex items-center mb-6">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-[#0F4C81]" />
                    <span className="text-sm font-medium text-foreground">Search Market Share Projection</span>
                  </div>
                </div>
                
                <div className="flex-1 flex flex-col justify-center">
                  <div className="relative h-56">
                    <svg className="w-full h-full" viewBox="0 0 480 220" fill="none">
                      {/* Grid lines */}
                      <path d="M 130 40 L 440 40" stroke="hsl(var(--border))" strokeWidth="1" opacity="0.3" />
                      <path d="M 130 80 L 440 80" stroke="hsl(var(--border))" strokeWidth="1" opacity="0.3" />
                      <path d="M 130 120 L 440 120" stroke="hsl(var(--border))" strokeWidth="1" opacity="0.3" />
                      <path d="M 130 160 L 440 160" stroke="hsl(var(--border))" strokeWidth="1" opacity="0.3" />
                      
                      {/* X-axis labels */}
                      <text x="150" y="185" fill="hsl(var(--muted-foreground))" fontSize="12" fontWeight="500" textAnchor="middle">2024</text>
                      <text x="245" y="185" fill="hsl(var(--muted-foreground))" fontSize="12" fontWeight="500" textAnchor="middle">2026</text>
                      <text x="340" y="185" fill="hsl(var(--muted-foreground))" fontSize="12" fontWeight="500" textAnchor="middle">2028</text>
                      <text x="435" y="185" fill="hsl(var(--muted-foreground))" fontSize="12" fontWeight="500" textAnchor="middle">2030</text>
                      
                      {/* Area fill for AI Search */}
                      <path
                        d="M 150 148 L 245 125 L 340 86 L 435 60 L 435 170 L 150 170 Z"
                        fill="#0F4C81"
                        opacity="0.1"
                      />
                      
                      {/* Traditional Search label on the left */}
                      <text x="30" y="48" fill="#6B7280" fontSize="11" fontWeight="500">Traditional Search</text>
                      <text x="30" y="62" fill="#6B7280" fontSize="10">(e.g., Google)</text>
                      
                      {/* Traditional Search line (90% -> 71% -> 48% -> 30%) - Grey */}
                      <path
                        d="M 150 52 L 245 75 L 340 98 L 435 122"
                        stroke="#9CA3AF"
                        strokeWidth="3"
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      {/* Traditional Search data points and labels */}
                      <circle cx="150" cy="52" r="6" fill="#9CA3AF" />
                      <text x="150" y="38" fill="#6B7280" fontSize="11" fontWeight="600" textAnchor="middle">90%</text>
                      <circle cx="245" cy="75" r="6" fill="#9CA3AF" />
                      <text x="245" y="61" fill="#6B7280" fontSize="11" fontWeight="600" textAnchor="middle">71%</text>
                      <circle cx="340" cy="98" r="6" fill="#9CA3AF" />
                      <text x="360" y="98" fill="#6B7280" fontSize="11" fontWeight="600" textAnchor="start">48%</text>
                      <circle cx="435" cy="122" r="6" fill="#9CA3AF" />
                      <text x="435" y="138" fill="#6B7280" fontSize="11" fontWeight="600" textAnchor="middle">30%</text>
                      
                      {/* AI Search label on the left */}
                      <text x="30" y="138" fill="#0F4C81" fontSize="11" fontWeight="500">AI Search</text>
                      <text x="30" y="152" fill="#0F4C81" fontSize="10">(e.g., ChatGPT)</text>
                      
                      {/* AI Search line (10% -> 29% -> 52% -> 70%) - Blue */}
                      <path
                        d="M 150 148 L 245 125 L 340 86 L 435 60"
                        stroke="#0F4C81"
                        strokeWidth="3"
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      {/* AI Search data points and labels */}
                      <circle cx="150" cy="148" r="6" fill="#0F4C81" />
                      <text x="150" y="164" fill="#0F4C81" fontSize="11" fontWeight="600" textAnchor="middle">10%</text>
                      <circle cx="245" cy="125" r="6" fill="#0F4C81" />
                      <text x="245" y="141" fill="#0F4C81" fontSize="11" fontWeight="600" textAnchor="middle">29%</text>
                      <circle cx="340" cy="86" r="6" fill="#0F4C81" />
                      <text x="320" y="80" fill="#0F4C81" fontSize="11" fontWeight="600" textAnchor="end">52%</text>
                      <circle cx="435" cy="60" r="6" fill="#0F4C81" />
                      <text x="435" y="46" fill="#0F4C81" fontSize="11" fontWeight="600" textAnchor="middle">70%</text>
                    </svg>
                  </div>
                  
                  {/* Callout badge */}
                  <div className="mt-2 flex justify-center">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#0F4C81] to-[#1a6bb8] text-white shadow-lg">
                      <span className="text-sm font-semibold">AI Search overtakes Traditional Search by 2028</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
