import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ServicesGrid from "@/components/ServicesGrid";
import GeoVsSeoSection from "@/components/GeoVsSeoSection";
import ComparisonSection from "@/components/ComparisonSection";
import Footer from "@/components/Footer";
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
        <div className="bg-muted">
          <ServicesGrid onCtaClick={handleCtaClick} />
        </div>
        <GeoVsSeoSection />
        <div className="bg-muted">
          <ComparisonSection />
        </div>
      </main>
      <Footer />
    </div>
  );
}
