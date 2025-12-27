import { FeatureGrid } from "@/components/landing/FeatureGrid";
import { Hero } from "@/components/landing/Hero";
import { Navbar } from "@/components/layout/Navbar";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white selection:bg-blue-500/30">
      <Navbar />
      <Hero />
      <FeatureGrid />

      {/* Simple Footer */}
      <footer className="py-12 border-t border-white/5 text-center text-gray-500 text-sm">
        <p>&copy; {new Date().getFullYear()} Capintel Terminal. All rights reserved.</p>
        <p className="mt-2">Institutional Market Intelligence Platform.</p>
      </footer>
    </main>
  );
}
