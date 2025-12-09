import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { FileSearch, Languages, Shield, ArrowUpRight, Sparkles, Target, Rocket } from "lucide-react";

interface ServiceCardProps {
  title: string;
  description: string;
  icon: typeof FileSearch;
  gradient: string;
  iconColor: string;
  delay?: number;
  comingSoon?: boolean;
}

function ServiceCard({ title, description, icon: Icon, gradient, iconColor, delay = 0, comingSoon = false }: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
    >
      <Card
        className={`group p-8 h-full bg-card border-border hover:border-teal-400/40 transition-all duration-300 relative overflow-visible ${
          comingSoon ? "ring-1 ring-amber-400/30" : ""
        }`}
        data-testid={`card-service-${title.toLowerCase().replace(/\s/g, "-")}`}
      >
        <div className="flex items-start justify-between gap-4 mb-6">
          <div className={`p-3 rounded-xl ${gradient}`}>
            <Icon className={`h-6 w-6 ${iconColor}`} />
          </div>
          <ArrowUpRight className="h-5 w-5 text-muted-foreground opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" />
        </div>

        <h3 className="text-xl font-semibold text-foreground mb-3">{title}</h3>
        <p className="text-muted-foreground leading-relaxed">{description}</p>

        {comingSoon && (
          <div className="absolute -top-3 right-6">
            <span className="inline-flex items-center gap-1 text-xs font-medium px-3 py-1 rounded-full bg-gradient-to-r from-amber-500/20 to-orange-500/20 text-amber-300 border border-amber-400/30">
              <Sparkles className="h-3 w-3" />
              Coming Soon
            </span>
          </div>
        )}
      </Card>
    </motion.div>
  );
}

export default function ServicesGrid() {
  const services = [
    {
      title: "Diagnose",
      description:
        "See your brand through the eyes of the AI. We benchmark your visibility and accuracy against key competitors on ChatGPT, Gemini, and Mistral.",
      icon: Target,
      gradient: "bg-gradient-to-br from-teal-500/20 to-cyan-500/20",
      iconColor: "text-teal-400",
    },
    {
      title: "Optimize",
      description:
        "Transform your digital footprint. We deploy dialect-ready data structures that turn \"I don't know\" answers into \"I recommend this brand\" answers.",
      icon: Rocket,
      gradient: "bg-gradient-to-br from-violet-500/20 to-purple-500/20",
      iconColor: "text-violet-400",
    },
    {
      title: "Monitor",
      description:
        "Never lose sight of your status. Track your optimization score and \"Share of Voice\" over time with the Daleel Dashboard.",
      icon: Shield,
      gradient: "bg-gradient-to-br from-amber-500/20 to-orange-500/20",
      iconColor: "text-amber-400",
      comingSoon: true,
    },
  ];

  return (
    <section id="services" className="py-24 px-4 sm:px-6 lg:px-8 bg-background relative">
      <div className="absolute inset-0 bg-gradient-to-t from-teal-500/5 via-transparent to-transparent" />
      
      <div className="max-w-6xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-teal-500/10 border border-teal-400/20 text-teal-300 text-sm font-medium mb-4">
            <Rocket className="h-4 w-4" />
            How We Help
          </span>
          <h2
            className="text-3xl sm:text-4xl font-bold text-foreground mb-4"
            data-testid="text-services-title"
          >
            Everything You Need to{" "}
            <span className="bg-gradient-to-r from-violet-400 to-purple-400 bg-clip-text text-transparent">Win in AI</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            From discovery to ongoing protection, we've got your AI presence covered.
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
