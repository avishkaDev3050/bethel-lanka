import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import ToursSection from "@/components/ToursSection";

export const metadata: Metadata = {
  title: "Sri Lanka Tour Packages | Bethel Lanka Tours",
  description:
    "Compare 6 handcrafted Sri Lanka tour packages from 3-day cultural escapes to 16-day private luxury journeys starting from Kandy and Colombo.",
};

export default function ToursPage() {
  return (
    <main className="min-h-screen bg-obsidian text-ivory pt-20">
      <Navbar />
      <ToursSection />
    </main>
  );
}import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import ToursSection from "@/components/ToursSection";

export const metadata: Metadata = {
  title: "Sri Lanka Tour Packages | Bethel Lanka Tours",
  description:
    "Compare 6 handcrafted Sri Lanka tour packages from 3-day cultural escapes to 16-day private luxury journeys starting from Kandy and Colombo.",
};

export default function ToursPage() {
  return (
    <main className="min-h-screen bg-obsidian text-ivory pt-20">
      <Navbar />
      <ToursSection />
    </main>
  );
}