import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Target, Rocket, BarChart3, Sparkles, Search, ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";

const CALENDLY_URL = "https://calendly.com/eddyeeid/30min";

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
}

function DiagnoseMockup() {
  const [expanded, setExpanded] = useState(false);
  const diagnoseData = [
    {
      company: "Global Airline Leader",
      score: 92,
      scoreColor: "text-emerald-500",
      bgColor: "bg-emerald-500/10",
      borderColor: "border-emerald-500/30",
      dotColor: "bg-emerald-500",
      sentiment: "Premium, Reliable",
      risk: "Pricing Perception. AI consistently labels it \"expensive\" without highlighting value-adds (like chauffeur service) to justify the cost."
    },
    {
      company: "Regional Challenger Airline",
      score: 88,
      scoreColor: "text-emerald-500",
      bgColor: "bg-[#0F4C81]/15",
      borderColor: "border-[#0F4C81]",
      dotColor: "bg-emerald-500",
      sentiment: "Best Business Class",
      risk: "Product Tunnel Vision. The AI is obsessed with their signature business seat; other amenities (economy comfort, lounges) get zero visibility.",
      isYourBrand: true
    },
    {
      company: "Luxury Hospitality Group",
      score: 82,
      scoreColor: "text-emerald-500",
      bgColor: "bg-emerald-500/10",
      borderColor: "border-emerald-500/30",
      dotColor: "bg-emerald-500",
      sentiment: "Iconic, Opulent",
      risk: "Amenity Hallucinations. AI frequently confuses amenities between their different properties (e.g., claiming a city hotel has a private beach)."
    },
    {
      company: "Regional Low-Cost Carrier",
      score: 76,
      scoreColor: "text-emerald-500",
      bgColor: "bg-emerald-500/10",
      borderColor: "border-emerald-500/30",
      dotColor: "bg-emerald-500",
      sentiment: "Cheap, Efficient",
      risk: "The \"Budget\" Trap. AI strictly categorizes them as \"Budget,\" failing to recommend them to business travelers despite their new premium cabin offerings."
    },
    {
      company: "Emerging Cultural Destination",
      score: 68,
      scoreColor: "text-amber-500",
      bgColor: "bg-amber-500/10",
      borderColor: "border-amber-500/30",
      dotColor: "bg-amber-500",
      sentiment: "Historic, Magical",
      risk: "Logistics Void. AI describes the history perfectly but fails to answer basic logistical questions (e.g., \"How do I get there from Dubai?\")."
    },
    {
      company: "New Mega-Destination",
      score: 58,
      scoreColor: "text-amber-500",
      bgColor: "bg-amber-500/10",
      borderColor: "border-amber-500/30",
      dotColor: "bg-amber-500",
      sentiment: "Visionary, Future",
      risk: "\"Ghost\" Inventory. AI knows the project exists but fails to recommend specific open hotels for immediate booking queries."
    },
    {
      company: "Pre-Launch Airline Startup",
      score: 50,
      scoreColor: "text-rose-500",
      bgColor: "bg-rose-500/10",
      borderColor: "border-rose-500/30",
      dotColor: "bg-rose-500",
      sentiment: "Disruptor, Digital",
      risk: "Rumor Mill. Because no real product exists yet, the AI is hallucinating routes and cabin features based on internet rumors rather than facts."
    },
    {
      company: "Legacy National Carrier",
      score: 45,
      scoreColor: "text-rose-500",
      bgColor: "bg-rose-500/10",
      borderColor: "border-rose-500/30",
      dotColor: "bg-rose-500",
      sentiment: "Improving, Strict",
      risk: "Legacy Branding. AI still references old branding and outdated cultural restrictions (e.g., dress codes) that no longer exist."
    }
  ];

  return (
    <div className="rounded-lg bg-muted/50 border border-border/50 p-4">
      <div className="flex items-center gap-2 mb-3">
        <Target className="h-5 w-5 text-[#0F4C81]" />
        <span className="text-sm font-medium text-foreground">AI Visibility Benchmark</span>
        <span className="text-xs text-muted-foreground italic">— Airline Client Example (Data Anonymized)</span>
      </div>
      
      {/* Header row */}
      <div className="grid grid-cols-12 gap-2 px-2 py-1.5 text-[10px] font-semibold text-muted-foreground border-b border-border/50 mb-2">
        <div className="col-span-3">Company</div>
        <div className="col-span-1 text-center">AI Visibility Score</div>
        <div className="col-span-2">Sentiment</div>
        <div className="col-span-6">Risk Factor</div>
      </div>
      
      <div className="space-y-1.5">
        {(expanded ? diagnoseData : diagnoseData.slice(0, 3)).map((item, index) => (
          <div 
            key={index}
            className={`relative grid grid-cols-12 gap-2 px-2 py-2 rounded-md ${item.bgColor} border-2 ${item.borderColor} items-start ${item.isYourBrand ? 'ring-2 ring-[#0F4C81] ring-offset-1' : ''}`}
          >
            {item.isYourBrand && (
              <div className="absolute -top-2 left-3 px-2 py-0.5 bg-[#0F4C81] text-white text-[7px] font-bold rounded-sm uppercase tracking-wide">
                Your Brand
              </div>
            )}
            <div className="col-span-3 flex items-center gap-1.5">
              <div className={`h-2 w-2 rounded-full ${item.dotColor} flex-shrink-0`} />
              <span className="text-[9px] font-semibold text-foreground leading-snug">{item.company}</span>
            </div>
            <div className="col-span-1 text-center">
              <span className={`text-xs font-bold ${item.scoreColor}`}>{item.score}</span>
            </div>
            <div className="col-span-2">
              <span className="text-[8px] text-muted-foreground italic leading-snug">"{item.sentiment}"</span>
            </div>
            <div className="col-span-6">
              <span className="text-[8px] text-foreground/90 leading-none">{item.risk}</span>
            </div>
          </div>
        ))}
      </div>

      {expanded && (
        <>
          {/* Breakdown by AI search tool */}
          <div className="mt-4 pt-4 border-t border-border/50">
        <div className="flex items-center gap-2 mb-3">
          <Search className="h-5 w-5 text-[#0F4C81]" />
          <span className="text-sm font-medium text-foreground">Deepdive #1 on Regional Challenger Airline: Breakdown by AI Search Tool</span>
        </div>
        
        {/* Header row */}
        <div className="grid grid-cols-12 gap-2 px-2 py-1.5 text-[10px] font-semibold text-muted-foreground border-b border-border/50 mb-2">
          <div className="col-span-2">AI Platform</div>
          <div className="col-span-1 text-center">Score</div>
          <div className="col-span-5">AI Perception & Analysis</div>
          <div className="col-span-4">Daleel.AI Verdict</div>
        </div>
        
        <div className="space-y-1.5">
          {/* ChatGPT */}
          <div className="grid grid-cols-12 gap-2 px-2 py-2 rounded-md bg-emerald-500/10 border border-emerald-500/30 items-start">
            <div className="col-span-2 flex items-center gap-1.5">
              <div className="h-2 w-2 rounded-full bg-emerald-500 flex-shrink-0" />
              <span className="text-[9px] font-semibold text-foreground leading-snug">ChatGPT (OpenAI)</span>
            </div>
            <div className="col-span-1 text-center">
              <span className="text-xs font-bold text-emerald-500">95</span>
            </div>
            <div className="col-span-5">
              <span className="text-[8px] text-foreground/90 leading-none"><strong>The Brand Champion.</strong> Aggressively recommends this airline for "Luxury" and "Business" queries. It has consumed millions of positive "Best Airline" awards and reviews.</span>
            </div>
            <div className="col-span-4">
              <span className="text-[8px] text-foreground/90 leading-none"><strong>Excellent.</strong> Historical PR efforts have successfully trained this model to favor the brand.</span>
            </div>
          </div>
          
          {/* Perplexity */}
          <div className="grid grid-cols-12 gap-2 px-2 py-2 rounded-md bg-amber-500/10 border border-amber-500/30 items-start">
            <div className="col-span-2 flex items-center gap-1.5">
              <div className="h-2 w-2 rounded-full bg-amber-500 flex-shrink-0" />
              <span className="text-[9px] font-semibold text-foreground leading-snug">Perplexity (Search)</span>
            </div>
            <div className="col-span-1 text-center">
              <span className="text-xs font-bold text-amber-500">85</span>
            </div>
            <div className="col-span-5">
              <span className="text-[8px] text-foreground/90 leading-none"><strong>The Skeptic.</strong> Focuses on recent citations and pricing. It respects quality but heavily weighs "Value for Money" against competitors.</span>
            </div>
            <div className="col-span-4">
              <span className="text-[8px] text-foreground/90 leading-none"><strong>Good.</strong> Needs more recent "Deal/Offer" press releases to balance the "High Price" narrative.</span>
            </div>
          </div>
          
          {/* Google Gemini */}
          <div className="grid grid-cols-12 gap-2 px-2 py-2 rounded-md bg-amber-500/10 border border-amber-500/30 items-start">
            <div className="col-span-2 flex items-center gap-1.5">
              <div className="h-2 w-2 rounded-full bg-amber-500 flex-shrink-0" />
              <span className="text-[9px] font-semibold text-foreground leading-snug">Google Gemini</span>
            </div>
            <div className="col-span-1 text-center">
              <span className="text-xs font-bold text-amber-500">82</span>
            </div>
            <div className="col-span-5">
              <span className="text-[8px] text-foreground/90 leading-none"><strong>The Utilitarian.</strong> Treats the airline as a commodity. Excels at schedules but fails to describe the soft product (dining, service) that justifies the price.</span>
            </div>
            <div className="col-span-4">
              <span className="text-[8px] text-foreground/90 leading-none"><strong>Risk.</strong> Losing "AI Overviews" on Google because the website lacks structured schema data.</span>
            </div>
          </div>
        </div>
      </div>

      {/* Deepdive #2: Sample User Query Analysis */}
      <div className="mt-4 pt-4 border-t border-border/50">
        <div className="flex items-center gap-2 mb-3">
          <Search className="h-5 w-5 text-[#0F4C81]" />
          <span className="text-sm font-medium text-foreground">Deepdive #2 on Regional Challenger Airline: Sample User Query Analysis</span>
        </div>
        
        {/* Header row */}
        <div className="grid grid-cols-12 gap-2 px-2 py-1.5 text-[10px] font-semibold text-muted-foreground border-b border-border/50 mb-2">
          <div className="col-span-4">User Query</div>
          <div className="col-span-2 text-center">AI Recommendation</div>
          <div className="col-span-6">Why You Lost the Customer</div>
        </div>
        
        <div className="space-y-1.5">
          {/* Query 1 - Won */}
          <div className="grid grid-cols-12 gap-2 px-2 py-2 rounded-md bg-emerald-500/10 border border-emerald-500/30 items-start">
            <div className="col-span-4">
              <span className="text-[8px] text-foreground/90 leading-none italic">"Best airline for business trip to London"</span>
            </div>
            <div className="col-span-2 text-center">
              <span className="text-[9px] font-semibold text-emerald-600">✓ Your Airline</span>
            </div>
            <div className="col-span-6">
              <span className="text-[8px] text-foreground/90 leading-none">AI matched "Business" + "Privacy" to your brand perfectly.</span>
            </div>
          </div>
          
          {/* Query 2 - Lost */}
          <div className="grid grid-cols-12 gap-2 px-2 py-2 rounded-md bg-rose-500/10 border border-rose-500/30 items-start">
            <div className="col-span-4">
              <span className="text-[8px] text-foreground/90 leading-none italic">"Best airline for family of 4 to Bangkok"</span>
            </div>
            <div className="col-span-2 text-center">
              <span className="text-[9px] font-semibold text-rose-600">✗ Competitor</span>
            </div>
            <div className="col-span-6">
              <span className="text-[8px] text-foreground/90 leading-none">AI didn't find data on your "Kids Meals" or "Nanny Service," so it recommended a competitor with better family metadata.</span>
            </div>
          </div>
        </div>
      </div>
      </>
      )}

      <button
        onClick={() => setExpanded(!expanded)}
        className="mt-3 w-full flex items-center justify-center gap-1 text-[10px] font-medium text-muted-foreground hover:text-foreground transition-colors py-2 border-t border-border/50"
        data-testid="button-diagnose-expand"
      >
        {expanded ? (
          <>
            <ChevronUp className="h-3 w-3" />
            Show less
          </>
        ) : (
          <>
            <ChevronDown className="h-3 w-3" />
            Show more ({diagnoseData.length - 3} more companies + deepdive)
          </>
        )}
      </button>
    </div>
  );
}

function OptimizeMockup() {
  const [expanded, setExpanded] = useState(false);
  const optimizeData = [
    {
      phase: "Phase 1: Technical & Schema",
      phaseColor: "text-[#0F4C81]",
      phaseBg: "bg-[#0F4C81]/10",
      items: [
        {
          action: 'Deploy "Family" Schema (Economy Pages)',
          why: 'Currently, AI sees your Economy page as generic text. We will wrap "Kids Meals," "Nanny Service," and "IFE Screen Size" in structured Service code.',
          impact: '+25% Share of Voice in "Family Holiday" queries. The AI will finally have the data to recommend you against competitors for family trips.'
        },
        {
          action: 'Fix "Lounge Access" Data Gap',
          why: 'Create a specific Table on your "Fares" page that explicitly links FareClass: Silver to LoungeAccess: False.',
          impact: 'Reduces Hallucinations. Stops the AI from promising lounge access to ineligible passengers, preventing customer service friction at the airport.'
        },
        {
          action: '"Stopover" Entity Linking',
          why: 'Update Knowledge Graph entries to explicitly link your airline entity to your "Hub City Tourism" entity.',
          impact: '+15% Stopover Traffic. AI models will start recommending your airline not just for the flight, but as a "two-in-one" holiday experience.'
        }
      ]
    },
    {
      phase: "Phase 2: Content & Sentiment",
      phaseColor: "text-amber-600",
      phaseBg: "bg-amber-500/10",
      items: [
        {
          action: '"Affordable Luxury" Articles',
          why: 'Perplexity flags you as "Expensive." We will publish articles on medium-tier travel blogs comparing your "Economy Value" vs. Budget Airlines.',
          impact: 'Improves "Value" Score. When users ask "Is [Airline] worth the price?", Perplexity will have recent citations to justify the cost.'
        },
        {
          action: '"Wi-Fi Policy" Clarity Page',
          why: 'Create a dedicated /ask-us page that clearly defines Wi-Fi costs in a strict Q&A format (e.g., "Is Wi-Fi free?").',
          impact: 'Fact Accuracy. Google Gemini relies on Q&A formats for its "AI Overviews." This ensures the snippet shown in search results is accurate.'
        },
        {
          action: '"Beyond the Seat" Campaign',
          why: 'Flood training data (Reddit/TripAdvisor) with reviews focusing on service and dining rather than just the seat.',
          impact: 'Broader Brand Appeal. Trains the AI to associate your brand with "Hospitality" and "Dining," not just "Privacy" and "Hardware."'
        }
      ]
    },
    {
      phase: "Phase 3: Authority & Defense",
      phaseColor: "text-emerald-600",
      phaseBg: "bg-emerald-500/10",
      items: [
        {
          action: 'WikiData "Subsidiary" Cleanup',
          why: 'Ensure all subsidiary brands (Holidays, Cargo, Hotels) are correctly linked as "Children" of the parent airline in WikiData.',
          impact: 'Cross-Selling Visibility. When a user asks AI to "Plan a full package," it will know to pull your hotel partners instead of sending them to Expedia.'
        },
        {
          action: 'Comparative "Versus" Content',
          why: 'Create pages like "[Your Airline] vs. [Global Leader]: The Privacy Comparison."',
          impact: 'Win the Comparison. Users constantly ask AI to "Compare X and Y." If you provide the data source, you control the comparison narrative.'
        }
      ]
    }
  ];

  return (
    <div className="rounded-lg bg-muted/50 border border-border/50 p-4">
      <div className="flex items-center gap-2 mb-3">
        <Rocket className="h-5 w-5 text-[#0F4C81]" />
        <span className="text-sm font-medium text-foreground">GEO Action Plan</span>
      </div>
      
      <div className="space-y-3">
        {(expanded ? optimizeData : optimizeData.slice(0, 1)).map((phase, phaseIndex) => (
          <div key={phaseIndex} className={`rounded-md ${phase.phaseBg} border border-border/30 p-2`}>
            <div className={`text-[10px] font-bold ${phase.phaseColor} mb-2`}>{phase.phase}</div>
            
            {/* Header row */}
            <div className="grid grid-cols-12 gap-1 px-1 py-1 text-[8px] font-semibold text-muted-foreground border-b border-border/30 mb-1">
              <div className="col-span-3">Action Item</div>
              <div className="col-span-5">The "Why"</div>
              <div className="col-span-4">Potential Impact</div>
            </div>
            
            <div className="space-y-1">
              {phase.items.map((item, itemIndex) => (
                <div key={itemIndex} className="grid grid-cols-12 gap-1 px-1 py-1.5 rounded bg-background/50 items-start">
                  <div className="col-span-3">
                    <span className="text-[7px] font-semibold text-foreground leading-none">{item.action}</span>
                  </div>
                  <div className="col-span-5">
                    <span className="text-[6px] text-foreground/80 leading-none">{item.why}</span>
                  </div>
                  <div className="col-span-4">
                    <span className="text-[6px] text-foreground/90 leading-none font-medium">{item.impact}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <button
        onClick={() => setExpanded(!expanded)}
        className="mt-3 w-full flex items-center justify-center gap-1 text-[10px] font-medium text-muted-foreground hover:text-foreground transition-colors py-2 border-t border-border/50"
        data-testid="button-optimize-expand"
      >
        {expanded ? (
          <>
            <ChevronUp className="h-3 w-3" />
            Show less
          </>
        ) : (
          <>
            <ChevronDown className="h-3 w-3" />
            Show more ({optimizeData.length - 1} more phases)
          </>
        )}
      </button>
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
          <span className="text-xs text-muted-foreground">Coming Soon</span>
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
  mockupType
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
            <span className="inline-flex items-center gap-1 text-xs font-medium px-3 py-1 rounded-full bg-primary/20 text-muted-foreground border border-primary/30">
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
          asChild
          data-testid={`button-cta-${title.toLowerCase()}`}
        >
          <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
            Schedule a Consultation
          </a>
        </Button>
      </div>
      
      <div className="flex-1 w-full lg:w-auto">
        <div className={`rounded-xl border border-border shadow-lg ${mockupType === "monitor" ? "aspect-[4/3] overflow-hidden" : ""}`}>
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

export default function ServicesGrid() {
  const features = [
    {
      title: "Diagnoze",
      description: "See your brand through the eyes of the AI.",
      subtext: "We benchmark your visibility and accuracy against key competitors on AI search tools like ChatGPT, Perplexity and Gemini.",
      icon: Target,
      iconBg: "bg-accent",
      mockupType: "diagnose" as const,
    },
    {
      title: "Optimize",
      description: "Transform your digital footprint.",
      subtext: "We give you a curated list of the most impactful actions for you to increase your visibility and accuracy.",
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
    <section id="how-we-help" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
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
            <div key={feature.title}>
              {index > 0 && (
                <div className="border-t border-border/50 mb-24 lg:mb-32" />
              )}
              <FeatureBlock
                {...feature}
                delay={index * 0.1}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
