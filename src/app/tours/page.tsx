import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import ToursSection from "@/components/ToursSection";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Sri Lanka Tour Packages | Bethel Lanka Tours",
  description:
    "Compare 6 handcrafted Sri Lanka tour packages from 3-day cultural escapes to 16-day paradise tours.",
};

export default function ToursPage() {
  return (
    <main className="min-h-screen bg-obsidian text-ivory pt-20">
      <Navbar />
      <ToursSection />
      <Footer />
    </main>
  );
}