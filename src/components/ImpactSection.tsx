"use client";

import Image from "next/image";
import { useState } from "react";

const tabs = ["Single", "Married", "Married + Kids"] as const;

const impactByTab = {
  Single: [
    "Awalnya cuma iseng, lama-lama HP dijual. Motor digadai. Circle hilang.",
    "Pinjol di mana-mana. Tiap hari dikejar telepon, WA, sampai terror.",
    "Ga ada tabungan, ga ada aset. Tua miskin nanti ga ada yang ngurusin.",
  ],
  Married: [
    "Barang rumah pelan-pelan habis buat nutup kekalahan.",
    "Debt collector masuk ke hidup keluarga tiap hari.",
    "Hubungan retak, rasa aman hilang, masa depan makin gelap.",
  ],
  "Married + Kids": [
    "Biaya sekolah dan kebutuhan anak jadi korban utama.",
    "Anak ikut ngerasain stres dari tagihan dan ancaman.",
    "Masa depan anak dipotong buat bayar kekalahan orang tua.",
  ],
};

const cards = [
  {
    phase: "Phase 1",
    title: "Gadget & Motor Melayang",
    redWord: "Melayang",
    image: "/judol/gadget.svg",
    tag: "No friends left",
  },
  {
    phase: "Phase 2",
    title: "Dikejar Debt Collector",
    redWord: "Debt Collector",
    image: "/judol/debt.svg",
    tag: "Terror 24/7",
  },
  {
    phase: "End Game",
    title: "Masa Depan Hancur",
    redWord: "Hancur",
    image: "/judol/future.svg",
    tag: "Game over",
  },
];

export default function ImpactSection() {
  const [activeTab, setActiveTab] = useState<(typeof tabs)[number]>("Single");

  return (
    <section className="bg-zinc-950 py-16 text-white">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-4xl font-black uppercase tracking-tight md:text-6xl">Dampak Buat Lo</h2>
            <p className="mt-2 text-sm text-zinc-400">Choose your fighter (victim):</p>
          </div>

          <div className="flex flex-wrap gap-2">
            {tabs.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`border-2 px-4 py-2 text-[10px] font-black uppercase tracking-wider transition duration-300 md:text-xs ${
                  activeTab === tab
                    ? "border-red-500 bg-red-500 text-white"
                    : "border-zinc-700 bg-zinc-900 text-zinc-300 hover:border-red-500"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {cards.map((card, index) => (
            <article
              key={card.title}
              className="group overflow-hidden border-2 border-zinc-700 bg-zinc-900 transition duration-300 hover:scale-[1.02] hover:border-red-500"
            >
              <div className="relative h-56 overflow-hidden">
                <Image src={card.image} alt={card.title} fill className="object-cover grayscale" />
                <div className="absolute inset-0 bg-black/60" />
                <div className="absolute left-3 top-3 border border-zinc-500 bg-black px-2 py-1 text-[10px] font-black uppercase tracking-widest">
                  {card.phase}
                </div>
              </div>

              <div className="space-y-3 p-4">
                <h3 className="text-3xl font-black uppercase leading-tight">
                  {card.title.replace(card.redWord, "")}
                  <span className="block text-red-500">{card.redWord}</span>
                </h3>
                <p className="min-h-20 text-sm text-zinc-300">{impactByTab[activeTab][index]}</p>
                <p className="text-xs font-black uppercase tracking-wider text-red-500">⦿ {card.tag}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
