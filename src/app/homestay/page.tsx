import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import HomestaySection from "@/components/HomestaySection";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Bethel Homestay Kandy | Bethel Lanka Tours",
  description:
    "Stay with Rasika and Dilini at Bethel Homestay, Hanthana Place, Kandy — clean rooms, mountain views, and authentic Sri Lankan cuisine.",
};

export default function HomestayPage() {
  return (
    <main className="min-h-screen bg-obsidian text-ivory pt-20">
      <Navbar />
      <HomestaySection />
      <Footer />
    </main>
  );
}