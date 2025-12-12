import { motion } from "framer-motion";

export default function GeoVsSeoSection() {
  const comparisonData = [
    {
      feature: "The Goal",
      seo: "To rank your website link on Page 1 of Google.",
      geo: "To make your brand the cited answer in AI Searches such as ChatGPT and Gemini."
    },
    {
      feature: "The User Behavior",
      seo: 'Users type keywords ("best crm dubai") and click links to find answers.',
      geo: 'Users ask questions ("What is the best CRM in Dubai and why?") and read the answer directly.'
    },
    {
      feature: "The Metric",
      seo: "Traffic & Clicks. Success = user visiting your site.",
      geo: "Share of Voice & Citations. Success = AI recommending you."
    },
    {
      feature: "The Content Strategy",
      seo: "Writing for the algorithm (keywords, backlink farming).",
      geo: 'Writing for the "Answer" (structured facts, authoritative sources).'
    },
    {
      feature: "Why it's declining / rising",
      seo: '"Zero-Click" Future. 50% of searches now end without a click because Google answers it directly.',
      geo: "High Intent. Users who ask AI for specific advice are much closer to buying."
    }
  ];

  return (
    <section id="geo-vs-seo" className="py-24 px-4 sm:px-6 lg:px-8 bg-background">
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
            data-testid="text-geo-seo-title"
          >
            GEO vs. SEO
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Traditional Search Engine Optimization (SEO) optimizes for search engines. Generative Engine Optimization (GEO) optimizes for AI — the new way customers discover brands.</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="rounded-xl border border-border bg-card overflow-visible relative mt-4"
        >
          {/* Header row */}
          <div className="grid grid-cols-12 bg-muted/50">
            <div className="col-span-3 p-4 border-r border-border">
              <span className="font-semibold text-foreground">Feature</span>
            </div>
            <div className="col-span-4 p-4 border-r border-border bg-muted/30">
              <span className="font-semibold text-muted-foreground">SEO (The Old Way)</span>
            </div>
            <div className="col-span-5 p-4 bg-[#0F4C81]/15 border-l-2 border-t-2 border-r-2 border-[#0F4C81] rounded-tr-lg relative">
              <div className="absolute -top-3 right-4 px-3 py-1 bg-[#0F4C81] text-white text-xs font-semibold rounded-full">
                WHAT WE OFFER
              </div>
              <span className="font-semibold text-[#0F4C81]">GEO (The New Way)</span>
            </div>
          </div>
          
          {/* Data rows */}
          {comparisonData.map((row, index) => (
            <div 
              key={index} 
              className={`grid grid-cols-12 ${index !== comparisonData.length - 1 ? 'border-b border-border' : ''}`}
            >
              <div className="col-span-3 p-4 border-r border-border bg-muted/20">
                <span className="font-medium text-foreground text-sm">{row.feature}</span>
              </div>
              <div className="col-span-4 p-4 border-r border-border">
                <span className="text-muted-foreground text-sm">{row.seo}</span>
              </div>
              <div className={`col-span-5 p-4 bg-[#0F4C81]/10 border-l-2 border-r-2 border-[#0F4C81] ${index === comparisonData.length - 1 ? 'border-b-2 rounded-br-lg' : ''}`}>
                <span className="text-foreground text-sm">{row.geo}</span>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
