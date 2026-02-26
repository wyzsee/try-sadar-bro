import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import ImpactSection from "@/components/ImpactSection";
import Navbar from "@/components/Navbar";
import SlotMachine from "@/components/SlotMachine";

const stats = [
  { label: "TOTAL LOSS", value: "RP 50JT+" },
  { label: "DEBT COLLECTED", value: "RP 100JT+" },
  { label: "WIN RATE", value: "0%" },
];

export default function JudolPage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-white text-black">
      <Navbar />
      <Hero />

      <section className="border-y-2 border-red-500 bg-black py-4">
        <div className="container mx-auto grid gap-3 px-4 text-center md:grid-cols-3 md:px-8">
          {stats.map((stat, index) => (
            <div key={stat.label} className="relative border border-zinc-800 bg-black p-3">
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500">{stat.label}</p>
              <p className="mt-1 text-4xl font-black uppercase text-white md:text-5xl">
                <span className={stat.label === "WIN RATE" ? "text-red-500" : "text-white"}>{stat.value}</span>
              </p>
              {index < 2 ? (
                <span className="absolute -right-2 top-1/2 hidden -translate-y-1/2 text-zinc-700 md:block">/</span>
              ) : null}
            </div>
          ))}
        </div>
      </section>

      <SlotMachine />
      <ImpactSection />
      <CTASection />
      <Footer />
    </main>
  );
}
