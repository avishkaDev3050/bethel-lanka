import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import ReviewsSection from "@/components/ReviewsSection";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Guest Reviews | Bethel Lanka Tours",
  description:
    "Verified Tripadvisor reviews from Italy, India, Germany, and France guests traveling with Bethel Lanka Tours and Rasika.",
};

export default function ReviewsPage() {
  return (
    <main className="min-h-screen bg-obsidian text-ivory pt-20">
      <Navbar />
      <ReviewsSection />
      <Footer />
    </main>
  );
}