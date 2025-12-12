import { motion } from "framer-motion";
import { Check, X } from "lucide-react";

function SectionIndicator({ number }: { number: number }) {
  return (
    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-accent text-accent-foreground font-bold text-lg mb-6">
      {number}
    </div>
  );
}

export default function GeoVsSeoSection() {
  const seoItems = [
    { text: "Optimizes for Google crawlers", included: true },
    { text: "Focuses on keywords and backlinks", included: true },
    { text: "Results appear in search rankings", included: true },
    { text: "Works with AI-generated answers", included: false },
    { text: "Optimizes for conversational queries", included: false },
    { text: "Controls brand representation in AI", included: false },
  ];

  const geoItems = [
    { text: "Optimizes for AI language models", included: true },
    { text: "Focuses on structured data and context", included: true },
    { text: "Results appear in AI conversations", included: true },
    { text: "Works with ChatGPT, Gemini, Perplexity", included: true },
    { text: "Optimizes for conversational queries", included: true },
    { text: "Controls brand representation in AI", included: true },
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
          <SectionIndicator number={2} />
          <h2
            className="text-3xl sm:text-4xl font-bold text-foreground mb-4"
            data-testid="text-geo-seo-title"
          >
            GEO vs. SEO
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Traditional SEO optimizes for search engines. GEO optimizes for AI — the new way customers discover brands.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-xl border border-border bg-card p-8"
          >
            <h3 className="text-xl font-bold text-foreground mb-6">Traditional SEO</h3>
            <ul className="space-y-4">
              {seoItems.map((item, index) => (
                <li key={index} className="flex items-center gap-3">
                  {item.included ? (
                    <div className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center">
                      <Check className="w-4 h-4 text-emerald-500" />
                    </div>
                  ) : (
                    <div className="w-6 h-6 rounded-full bg-rose-500/20 flex items-center justify-center">
                      <X className="w-4 h-4 text-rose-500" />
                    </div>
                  )}
                  <span className={item.included ? "text-foreground" : "text-muted-foreground"}>
                    {item.text}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="rounded-xl border-2 border-accent bg-card p-8 relative"
          >
            <div className="absolute -top-3 left-6 px-3 py-1 bg-accent text-accent-foreground text-xs font-semibold rounded-full">
              RECOMMENDED
            </div>
            <h3 className="text-xl font-bold text-foreground mb-6">GEO (What we do)</h3>
            <ul className="space-y-4">
              {geoItems.map((item, index) => (
                <li key={index} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center">
                    <Check className="w-4 h-4 text-accent" />
                  </div>
                  <span className="text-foreground">{item.text}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
