import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ServicesGrid from "@/components/ServicesGrid";
import GeoVsSeoSection from "@/components/GeoVsSeoSection";
import ComparisonSection from "@/components/ComparisonSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <div className="bg-muted">
          <ServicesGrid />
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
