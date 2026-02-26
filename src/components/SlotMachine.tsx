"use client";

import { useMemo, useState } from "react";

type ReelItem = "💩" | "🤡" | "💸";

const reelBySpin = {
  1: ["💸", "💩", "🤡"] as ReelItem[],
  2: ["💸", "💸", "💸"] as ReelItem[],
  3: ["💩", "🤡", "💩"] as ReelItem[],
};

export default function SlotMachine() {
  const [balanceInput, setBalanceInput] = useState("250000");
  const [balance, setBalance] = useState<number | null>(null);
  const [spinCount, setSpinCount] = useState(0);
  const [message, setMessage] = useState("System rigged. You lose. Try it anyway.");
  const [reels, setReels] = useState<ReelItem[]>(["💩", "🤡", "💸"]);

  const currentBalance = (balance ?? Number(balanceInput)) || 0;
  const isBroke = balance !== null && balance <= 0;

  const displayMessage = useMemo(() => {
    if (isBroke) return "Saldo habis bro. Realita lebih kejam.";
    return message;
  }, [isBroke, message]);

  const handleSpin = () => {
    const startingBalance = balance ?? Number(balanceInput);

    if (!startingBalance || startingBalance <= 0) {
      setBalance(0);
      setMessage("Isi saldo dulu kalau mau ngerasain dijebak sistem.");
      setReels(["💩", "💩", "💩"]);
      return;
    }

    const nextSpin = spinCount + 1;
    let nextBalance = startingBalance;

    if (nextSpin === 1) {
      nextBalance = Math.max(startingBalance - Math.round(startingBalance * 0.2), 0);
      setMessage("Spin 1: kalah dikit biar lo yakin bisa balik modal.");
      setReels(reelBySpin[1]);
    } else if (nextSpin === 2) {
      nextBalance = startingBalance + Math.round(startingBalance * 0.9);
      setMessage("Spin 2: menang besar. Umpan bandar berhasil.");
      setReels(reelBySpin[2]);
    } else {
      nextBalance = Math.max(startingBalance - Math.round(startingBalance * 0.55), 0);
      setMessage("Spin 3+: kalah terus. Rumah selalu menang.");
      setReels(reelBySpin[3]);
    }

    setBalance(nextBalance);
    setSpinCount(nextSpin);
  };

  return (
    <section className="bg-zinc-100 py-16">
      <div className="container mx-auto px-4 md:px-8">
        <div className="mx-auto max-w-5xl text-center">
          <h2 className="text-5xl font-black uppercase leading-[0.9] tracking-tight text-black md:text-7xl">
            Simulasi
            <br />
            Kehancuran
          </h2>
          <p className="mx-auto mt-4 w-fit border-2 border-black bg-white px-4 py-2 font-mono text-sm text-black shadow-[3px_3px_0_0_#000]">
            System rigged. You lose. Try it anyway.
          </p>
        </div>

        <div className="mx-auto mt-10 max-w-4xl border-4 border-black bg-zinc-900 p-4 shadow-[10px_10px_0_0_#000] md:p-6">
          <div className="border-2 border-black bg-red-500 px-4 py-3 text-center text-base font-black uppercase tracking-[0.15em] text-white md:text-lg">
            Rungkad Machine 3000
          </div>

          <div className="mt-4 border-2 border-zinc-700 bg-black p-6">
            <div className="grid grid-cols-3 gap-3 md:gap-5">
              {reels.map((item, index) => (
                <div
                  key={`${item}-${index}`}
                  className="flex h-24 items-center justify-center border-2 border-zinc-500 bg-zinc-200 text-5xl shadow-md"
                >
                  {item}
                </div>
              ))}
            </div>

            <p
              className={`mx-auto mt-6 w-fit border-2 px-4 py-2 text-sm font-black uppercase tracking-wide ${
                isBroke ? "border-red-700 bg-red-500 text-white" : "border-black bg-white text-black"
              }`}
            >
              {displayMessage}
            </p>
          </div>

          <div className="mt-4 grid gap-3 md:grid-cols-[140px_1fr_110px]">
            <div className="border-2 border-black bg-black px-3 py-3 text-sm font-black text-white">
              Rp {currentBalance.toLocaleString("id-ID")}
            </div>

            <button
              type="button"
              onClick={handleSpin}
              disabled={isBroke}
              className="border-2 border-black bg-red-500 px-4 py-3 text-sm font-black uppercase tracking-[0.2em] text-white transition duration-300 hover:bg-red-600 disabled:cursor-not-allowed disabled:bg-zinc-600"
            >
              Spin (Sampe Miskin)
            </button>

            <div className="border-2 border-black bg-zinc-950 px-3 py-3 text-right text-sm font-black text-zinc-300">
              0.00%
            </div>
          </div>

          <input
            type="number"
            value={balanceInput}
            onChange={(event) => setBalanceInput(event.target.value)}
            disabled={isBroke}
            placeholder="Saldo awal"
            className="mt-4 w-full border-2 border-black bg-white px-3 py-3 text-sm font-bold text-black outline-none transition duration-300 placeholder:text-zinc-500 focus:border-red-500 disabled:cursor-not-allowed disabled:bg-zinc-300"
          />
        </div>
      </div>
    </section>
  );
}
