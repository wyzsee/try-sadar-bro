export default function Hero() {
  return (
    <section className="border-b-2 border-black bg-zinc-100 py-12 md:py-16">
      <div className="container mx-auto grid items-center gap-12 px-4 md:grid-cols-2 md:px-8">
        <div className="space-y-6">
          <div className="inline-block border-2 border-black bg-red-500 px-3 py-1 text-[10px] font-black uppercase tracking-[0.2em] text-white shadow-[3px_3px_0_0_#000] md:text-xs">
            WARNING: TOXIC ADDICTION
          </div>

          <h1 className="text-6xl font-black uppercase leading-[0.88] tracking-tight text-black md:text-8xl">
            Cie
            <br />
            Gabisa
            <br />
            <span className="inline-block border-2 border-red-600 bg-red-500 px-2 text-white">Makan</span>
          </h1>

          <p className="w-fit bg-black px-2 py-1 text-lg font-black text-white">Uangnya habis buat judol ya?</p>

          <div className="max-w-lg border-2 border-black bg-white p-4 shadow-[5px_5px_0_0_#000]">
            <p className="font-mono text-sm text-zinc-800">Saldo lo <span className="bg-red-500 px-1 font-black text-white">Rp 0</span>. Masih mau depo?</p>
            <p className="mt-2 font-mono text-sm text-zinc-700">Sadar diri bro, menang cuma mitos. Lo cuma sapi perah bandar.</p>
          </div>

          <div className="flex flex-wrap gap-4">
            <button
              type="button"
              className="border-2 border-black bg-black px-6 py-3 text-sm font-black uppercase tracking-wider text-white shadow-[4px_4px_0_0_#000] transition duration-300 hover:-translate-y-0.5"
            >
              Cek Realita
            </button>
            <button
              type="button"
              className="border-2 border-black bg-white px-6 py-3 text-sm font-black uppercase tracking-wider text-black shadow-[4px_4px_0_0_#ef4444] transition duration-300 hover:-translate-y-0.5"
            >
              Simulasi Rungkad
            </button>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md border-4 border-black bg-white p-6 shadow-[8px_8px_0_0_#000]">
          <div className="absolute inset-8 border-4 border-zinc-200" />

          <div className="relative mx-auto w-[80%] rotate-[-6deg] rounded-xl border-4 border-black bg-zinc-900 p-4 shadow-xl">
            <div className="rounded-lg bg-red-500 p-3 text-white">
              <p className="text-[10px] font-black uppercase tracking-widest">P-LAYING RISKY v2.0</p>
              <p className="mt-1 text-4xl font-black">Rp 0,-</p>
              <p className="text-[10px] font-black uppercase">Status: Broke AF</p>
            </div>

            <div className="mt-3 space-y-2 rounded-md bg-zinc-950 p-3 text-xs font-bold text-zinc-200">
              <div className="flex justify-between">
                <span>Transfer</span>
                <span className="text-red-500">- Rp 500K</span>
              </div>
              <div className="flex justify-between">
                <span>Transfer</span>
                <span className="text-red-500">- Rp 200K</span>
              </div>
            </div>
          </div>

          <div className="absolute right-0 top-6 rotate-12 border-2 border-black bg-red-500 px-4 py-2 text-sm font-black uppercase tracking-wider text-white shadow-md">
            SOLD OUT
          </div>
          <div className="absolute bottom-6 left-0 -rotate-12 border-2 border-black bg-white px-3 py-1 text-xs font-black uppercase tracking-widest">
            Balance: null
          </div>
        </div>
      </div>
    </section>
  );
}
