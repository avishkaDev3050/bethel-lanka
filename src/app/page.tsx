import AiConcierge from "@/components/AiConcierge";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import HomestaySection from "@/components/HomestaySection";
import Navbar from "@/components/Navbar";
import ReviewsSection from "@/components/ReviewsSection";
import ToursSection from "@/components/ToursSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-obsidian text-ivory">
      <Navbar />
      <Hero />
      <ToursSection />
      <AiConcierge />
      <HomestaySection />
      <ReviewsSection />
      <Footer />
    </main>
  );
}