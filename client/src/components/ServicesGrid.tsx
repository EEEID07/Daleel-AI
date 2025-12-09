import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { FileSearch, Languages, Shield, ArrowUpRight } from "lucide-react";

interface ServiceCardProps {
  title: string;
  description: string;
  icon: typeof FileSearch;
  delay?: number;
  accent?: boolean;
}

function ServiceCard({ title, description, icon: Icon, delay = 0, accent = false }: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
    >
      <Card
        className={`group p-8 h-full bg-card border-border hover:border-emerald-400/50 transition-all duration-300 relative overflow-visible ${
          accent ? "border-yellow-500/30" : ""
        }`}
        data-testid={`card-service-${title.toLowerCase().replace(/\s/g, "-")}`}
      >
        <div className="flex items-start justify-between mb-6">
          <div className={`p-3 rounded-lg ${accent ? "bg-yellow-500/10" : "bg-emerald-400/10"}`}>
            <Icon className={`h-6 w-6 ${accent ? "text-yellow-500" : "text-emerald-400"}`} />
          </div>
          <ArrowUpRight className="h-5 w-5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>

        <h3 className="text-xl font-semibold text-foreground mb-3">{title}</h3>
        <p className="text-muted-foreground leading-relaxed">{description}</p>

        {accent && (
          <div className="absolute -top-px -right-px w-20 h-20 overflow-hidden">
            <div className="absolute top-4 -right-8 w-28 text-center text-xs font-semibold py-1 bg-yellow-500 text-yellow-950 transform rotate-45">
              Featured
            </div>
          </div>
        )}
      </Card>
    </motion.div>
  );
}

export default function ServicesGrid() {
  const services = [
    {
      title: "The Audit",
      description:
        "We stress-test your brand on GPT-4, Gemini, and Claude to find errors, hallucinations, and missed opportunities.",
      icon: FileSearch,
      accent: true,
    },
    {
      title: "Arabic Entity Engineering",
      description:
        "Schema markup and knowledge graphing optimized for Gulf & Egyptian dialects. Native Arabic AI understanding.",
      icon: Languages,
    },
    {
      title: "Reputation Shield",
      description:
        "Real-time monitoring of AI sentiment. Know instantly when LLMs are saying the wrong things about your brand.",
      icon: Shield,
    },
  ];

  return (
    <section id="services" className="py-24 px-4 sm:px-6 lg:px-8 bg-background">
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
            data-testid="text-services-title"
          >
            Our Services
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Comprehensive solutions to ensure your brand is accurately represented across all AI platforms.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <ServiceCard
              key={service.title}
              {...service}
              delay={index * 0.15}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
