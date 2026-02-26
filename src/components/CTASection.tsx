export default function CTASection() {
  return (
    <section className="border-y-2 border-black bg-zinc-100 py-20">
      <div className="container mx-auto px-4 text-center md:px-8">
        <div className="mx-auto flex size-20 items-center justify-center border-4 border-black bg-white text-4xl shadow-[6px_6px_0_0_#ef4444]">
          🤍
        </div>

        <h2 className="mt-8 text-6xl font-black uppercase leading-[0.88] tracking-tight text-black md:text-8xl">
          Udah Capek
          <span className="block text-red-500">Miskin?</span>
        </h2>

        <p className="mx-auto mt-4 w-fit border-2 border-zinc-400 bg-white px-4 py-2 font-mono text-sm text-zinc-800">
          Ga ada kata terlambat. Join komunitas Sadar Bro.
        </p>

        <button
          type="button"
          className="mt-8 border-2 border-black bg-black px-10 py-4 text-2xl font-black uppercase tracking-widest text-white shadow-[7px_7px_0_0_#000] transition duration-300 hover:bg-red-500"
        >
          Taubat Yuk →
        </button>
      </div>
    </section>
  );
}
