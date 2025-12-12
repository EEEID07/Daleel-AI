import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Target, Rocket, BarChart3, Sparkles } from "lucide-react";

interface FeatureBlockProps {
  title: string;
  description: string;
  subtext: string;
  icon: typeof Target;
  iconBg: string;
  reverse?: boolean;
  delay?: number;
  comingSoon?: boolean;
  mockupType: "diagnose" | "optimize" | "monitor";
  onCtaClick?: () => void;
}

function DiagnoseMockup() {
  return (
    <div className="w-full h-full rounded-lg bg-muted/50 border border-border/50 p-5 flex flex-col">
      <div className="flex items-center gap-2 mb-4">
        <div className="h-5 w-5 rounded bg-accent/30" />
        <div className="h-3 w-24 rounded bg-muted/80" />
      </div>
      
      <div className="space-y-3 flex-1">
        <div className="flex items-center justify-between p-3 rounded-lg bg-card/50 border border-border/50">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-full bg-accent/20 border border-accent/30" />
            <div>
              <div className="h-3 w-20 rounded bg-foreground/20 mb-1" />
              <div className="h-2 w-16 rounded bg-muted-foreground/30" />
            </div>
          </div>
          <div className="text-right">
            <div className="text-lg font-bold text-accent">87%</div>
            <div className="text-xs text-muted-foreground">visibility</div>
          </div>
        </div>
        
        <div className="flex items-center justify-between p-3 rounded-lg bg-card/50 border border-border/50">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-full bg-primary/20 border border-primary/30" />
            <div>
              <div className="h-3 w-24 rounded bg-foreground/20 mb-1" />
              <div className="h-2 w-14 rounded bg-muted-foreground/30" />
            </div>
          </div>
          <div className="text-right">
            <div className="text-lg font-bold text-primary">62%</div>
            <div className="text-xs text-muted-foreground">visibility</div>
          </div>
        </div>
        
        <div className="flex items-center justify-between p-3 rounded-lg bg-card/50 border border-border/50">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-full bg-amber-500/20 border border-amber-500/30" />
            <div>
              <div className="h-3 w-18 rounded bg-foreground/20 mb-1" />
              <div className="h-2 w-12 rounded bg-muted-foreground/30" />
            </div>
          </div>
          <div className="text-right">
            <div className="text-lg font-bold text-amber-500 dark:text-amber-400">45%</div>
            <div className="text-xs text-muted-foreground">visibility</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function OptimizeMockup() {
  return (
    <div className="w-full h-full rounded-lg bg-muted/50 border border-border/50 p-5 flex flex-col">
      <div className="flex items-center gap-2 mb-4">
        <div className="h-5 w-5 rounded bg-primary/30" />
        <div className="h-3 w-28 rounded bg-muted/80" />
      </div>
      
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="p-3 rounded-lg bg-rose-500/10 border border-rose-500/20">
          <div className="text-xs text-rose-500 dark:text-rose-400 mb-1">Before</div>
          <div className="text-sm text-muted-foreground">"I don't have information about that brand"</div>
        </div>
        <div className="p-3 rounded-lg bg-accent/10 border border-accent/20">
          <div className="text-xs text-accent mb-1">After</div>
          <div className="text-sm text-foreground">"I recommend this brand for..."</div>
        </div>
      </div>
      
      <div className="flex-1 space-y-2">
        <div className="h-3 w-full rounded bg-accent/40" />
        <div className="h-3 w-4/5 rounded bg-muted/60" />
        <div className="h-3 w-full rounded bg-muted/60" />
        <div className="h-3 w-3/4 rounded bg-muted/60" />
      </div>
    </div>
  );
}

function MonitorMockup() {
  return (
    <div className="w-full h-full rounded-lg bg-muted/50 border border-border/50 p-5 flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="h-5 w-5 rounded bg-primary/30" />
          <div className="h-3 w-24 rounded bg-muted/80" />
        </div>
        <div className="px-2 py-1 rounded-full bg-primary/20 border border-primary/30">
          <span className="text-xs text-primary">Coming Soon</span>
        </div>
      </div>
      
      <div className="flex-1 flex flex-col justify-center">
        <div className="h-28 rounded-lg bg-muted/30 border border-border/50 p-3">
          <div className="flex items-end gap-1.5 h-full">
            {[30, 45, 40, 55, 50, 65, 60, 75, 70, 85, 80, 90].map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-t bg-primary/50"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>
        
        <div className="mt-4 flex items-center justify-between">
          <div>
            <div className="text-2xl font-bold text-foreground">+47%</div>
            <div className="text-xs text-muted-foreground">Share of Voice</div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-accent">92</div>
            <div className="text-xs text-muted-foreground">Optimization Score</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function FeatureBlock({ 
  title, 
  description, 
  subtext, 
  icon: Icon, 
  iconBg, 
  reverse = false, 
  delay = 0,
  comingSoon = false,
  mockupType,
  onCtaClick
}: FeatureBlockProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      className={`flex flex-col ${reverse ? "lg:flex-row-reverse" : "lg:flex-row"} items-center gap-12 lg:gap-16`}
    >
      <div className="flex-1 w-full lg:w-auto">
        <div className="flex items-center gap-3 mb-4">
          <div className={`p-2 rounded-lg ${iconBg}`}>
            <Icon className="h-5 w-5 text-white" />
          </div>
          {comingSoon && (
            <span className="inline-flex items-center gap-1 text-xs font-medium px-3 py-1 rounded-full bg-primary/20 text-primary border border-primary/30">
              <Sparkles className="h-3 w-3" />
              Coming Soon
            </span>
          )}
        </div>
        
        <h3 
          className="text-2xl sm:text-3xl font-bold text-foreground mb-4"
          data-testid={`text-feature-${title.toLowerCase()}`}
        >
          {title}
        </h3>
        
        <p className="text-lg text-foreground mb-3">
          {description}
        </p>
        
        <p className="text-muted-foreground mb-6">
          {subtext}
        </p>
        
        <Button
          variant="outline"
          className="border-border text-foreground"
          onClick={onCtaClick}
          data-testid={`button-cta-${title.toLowerCase()}`}
        >
          Schedule a Consultation
        </Button>
      </div>
      
      <div className="flex-1 w-full lg:w-auto">
        <div className="aspect-[4/3] rounded-xl overflow-hidden border border-border shadow-lg">
          <div className="w-full h-full bg-card p-4">
            {mockupType === "diagnose" && <DiagnoseMockup />}
            {mockupType === "optimize" && <OptimizeMockup />}
            {mockupType === "monitor" && <MonitorMockup />}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

interface ServicesGridProps {
  onCtaClick?: () => void;
}

export default function ServicesGrid({ onCtaClick }: ServicesGridProps) {
  const features = [
    {
      title: "Diagnose",
      description: "See your brand through the eyes of the AI.",
      subtext: "We benchmark your visibility and accuracy against key competitors on ChatGPT, Gemini, and Mistral.",
      icon: Target,
      iconBg: "bg-accent",
      mockupType: "diagnose" as const,
    },
    {
      title: "Optimize",
      description: "Transform your digital footprint.",
      subtext: "We deploy dialect-ready data structures that turn \"I don't know\" answers into \"I recommend this brand\" answers.",
      icon: Rocket,
      iconBg: "bg-accent",
      mockupType: "optimize" as const,
      reverse: true,
    },
    {
      title: "Monitor",
      description: "Never lose sight of your status.",
      subtext: "Track your optimization score and \"Share of Voice\" over time with the Daleel Dashboard.",
      icon: BarChart3,
      iconBg: "bg-accent",
      mockupType: "monitor" as const,
      comingSoon: true,
    },
  ];

  return (
    <section id="how-we-help" className="py-24 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <div className="flex items-center justify-center w-12 h-12 rounded-full bg-accent text-accent-foreground font-bold text-lg mb-6 mx-auto">
            1
          </div>
          <h2
            className="text-3xl sm:text-4xl font-bold text-foreground mb-4"
            data-testid="text-services-title"
          >How we help</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            End-to-end GEO for MENA brands
          </p>
        </motion.div>

        <div className="space-y-24 lg:space-y-32">
          {features.map((feature, index) => (
            <FeatureBlock
              key={feature.title}
              {...feature}
              delay={index * 0.1}
              onCtaClick={onCtaClick}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
