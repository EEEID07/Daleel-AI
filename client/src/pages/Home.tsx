import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ComparisonSection from "@/components/ComparisonSection";
import ServicesGrid from "@/components/ServicesGrid";
import Footer from "@/components/Footer";
import { useToast } from "@/hooks/use-toast";

export default function Home() {
  const { toast } = useToast();

  const handleCtaClick = () => {
    toast({
      title: "Coming Soon",
      description: "The Hallucination Score tool is launching soon. Stay tuned!",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar onCtaClick={handleCtaClick} />
      <main>
        <Hero onCtaClick={handleCtaClick} />
        <ComparisonSection />
        <ServicesGrid />
      </main>
      <Footer />
    </div>
  );
}
