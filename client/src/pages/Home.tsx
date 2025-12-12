import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ServicesGrid from "@/components/ServicesGrid";
import GeoVsSeoSection from "@/components/GeoVsSeoSection";
import ComparisonSection from "@/components/ComparisonSection";
import Footer from "@/components/Footer";
import WaveDivider from "@/components/WaveDivider";
import { useToast } from "@/hooks/use-toast";

export default function Home() {
  const { toast } = useToast();

  const handleCtaClick = () => {
    toast({
      title: "Coming Soon",
      description: "The Daleel demo is launching soon. Stay tuned!",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar onCtaClick={handleCtaClick} />
      <main>
        <Hero onCtaClick={handleCtaClick} />
        
        {/* Wave transition from Hero to Services */}
        <div className="bg-background">
          <WaveDivider fillColor="hsl(var(--muted))" />
        </div>
        
        {/* Services section with muted background */}
        <div className="bg-muted">
          <ServicesGrid onCtaClick={handleCtaClick} />
          <WaveDivider fillColor="hsl(var(--background))" />
        </div>
        
        <GeoVsSeoSection />
        
        {/* Wave transition to Why Now */}
        <div className="bg-background">
          <WaveDivider fillColor="hsl(var(--muted))" />
        </div>
        
        {/* Comparison section with muted background */}
        <div className="bg-muted">
          <ComparisonSection />
        </div>
      </main>
      <Footer />
    </div>
  );
}
