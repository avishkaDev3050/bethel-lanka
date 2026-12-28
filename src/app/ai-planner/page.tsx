import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import AiConcierge from "@/components/AiConcierge";

export const metadata: Metadata = {
  title: "AI Travel Concierge & Trip Planner | Bethel Lanka Tours",
  description:
    "Ask instant questions about Sri Lanka tours, entrance fees, Kandy–Ella train seats, partner hotels, and TAXI 4 YOU transfers in English, German, or French.",
};

export default function AiPlannerPage() {
  return (
    <main className="min-h-screen bg-obsidian text-ivory pt-20">
      <Navbar />
      <AiConcierge />
    </main>
  );
}