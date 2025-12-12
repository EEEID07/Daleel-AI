import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function GeoVsSeoSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });
  
  const y = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  const comparisonData = [
    {
      feature: "1. The Primary Goal",
      seo: "Traffic. Get users to click a link and visit the website.",
      geo: "Utility. Be the direct answer cited by the AI (Zero-Click)."
    },
    {
      feature: "2. User Behavior",
      seo: '"I am Researching." Users browse multiple tabs to compare options.',
      geo: '"I Need a Solution." Users want a single, verified answer immediately.'
    },
    {
      feature: "3. Content Strategy",
      seo: "Keywords & Volume. Long-form articles targeting specific search phrases.",
      geo: "Facts & Structure. Concise, data-rich answers formatted for machine reading."
    },
    {
      feature: "4. Data Strategy",
      seo: "Unstructured Text. Information locked in paragraphs or PDFs is fine if keywords are present.",
      geo: 'Knowledge Graph (Entity-First). Data must be structured (tables, databases) so AI understands relationships (e.g., "CEO of," "Price of").'
    },
    {
      feature: "5. Technical Strategy",
      seo: "Meta Tags. Optimizing title tags and meta descriptions for human clicks.",
      geo: "Schema Markup. Optimizing code (JSON-LD) to explicitly label data for machine comprehension."
    },
    {
      feature: "6. Infrastructure",
      seo: "Indexability. Ensuring Google can find the page.",
      geo: 'Retrieval (RAG) Ready. Organizing content in "chunks" so AI can retrieve specific segments easily.'
    },
    {
      feature: "7. Digital PR",
      seo: 'Backlinks. Getting other sites to link to you to boost "PageRank."',
      geo: 'Mentions & Co-occurrence. Being mentioned alongside other authority brands (even without a link) to build "Trust."'
    },
    {
      feature: "8. Reputation",
      seo: "Star Ratings. Visual trust signals for humans (e.g., 5 stars on a landing page).",
      geo: 'Sentiment Analysis. The text of reviews matters; AI reads "buggy software" and summarizes it as a negative fact.'
    },
    {
      feature: "9. The KPI (Metric)",
      seo: 'Rankings & Sessions. "We are #1 for keyword X."',
      geo: 'Share of Voice. "We are cited in 60% of AI answers for topic X."'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  };

  const rowVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { duration: 0.5, ease: "easeOut" }
    }
  };

  return (
    <section ref={sectionRef} id="geo-vs-seo" className="py-24 px-4 sm:px-6 lg:px-8 bg-background overflow-hidden">
      <motion.div 
        className="max-w-6xl mx-auto"
        style={{ y, opacity }}
      >
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <h2
            className="text-3xl sm:text-4xl font-bold text-foreground mb-4"
            data-testid="text-geo-seo-title"
          >
            AEO vs. SEO
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Traditional Search Engine Optimization (SEO) optimizes for search engines. Answer Engine Optimization (AEO) optimizes for AI — the new way customers discover brands.</p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="rounded-xl border border-border bg-card overflow-visible relative mt-4"
        >
          {/* Header row */}
          <div className="grid grid-cols-12 bg-muted/50">
            <div className="col-span-3 p-4 border-r border-border">
              <span className="font-semibold text-foreground">Strategic Pillar</span>
            </div>
            <div className="col-span-4 p-4 border-r border-border bg-muted/30">
              <span className="font-semibold text-muted-foreground">SEO (Traditional)</span>
            </div>
            <div className="col-span-5 p-4 bg-[#0F4C81]/15 border-l-2 border-t-2 border-r-2 border-[#0F4C81] rounded-tr-lg relative">
              <div className="absolute -top-3 right-4 px-3 py-1 bg-[#0F4C81] text-white text-xs font-semibold rounded-full">
                WHAT WE OFFER
              </div>
              <span className="font-semibold text-[#0F4C81]">AEO (The Future)</span>
            </div>
          </div>
          
          {/* Data rows */}
          {comparisonData.map((row, index) => (
            <motion.div 
              key={index}
              variants={rowVariants}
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
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
