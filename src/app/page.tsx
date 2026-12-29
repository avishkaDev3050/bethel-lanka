import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ServicesSection from "@/components/ServicesSection";
import ToursSection from "@/components/ToursSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import AboutSection from "@/components/AboutSection";
import AiConcierge from "@/components/AiConcierge";
import HomestaySection from "@/components/HomestaySection";
import ReviewsSection from "@/components/ReviewsSection";
import Footer from "@/components/Footer";
import TaxiPartnerBanner from "@/components/TaxiPartnerBanner";

export default function Home() {
  return (
    <main className="min-h-screen bg-obsidian text-ivory">
      <Navbar />
      <Hero />
      <AboutSection />
      <ServicesSection />
      <ToursSection />
      <TaxiPartnerBanner />
      <WhyChooseUs />
      <HomestaySection />
      <AiConcierge />
      <ReviewsSection />
      <Footer />
    </main>
  );
}
