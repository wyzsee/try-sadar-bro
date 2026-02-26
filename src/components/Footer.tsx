export default function Footer() {
  return (
    <footer className="border-t-2 border-red-500 bg-black py-10 text-white">
      <div className="container mx-auto grid gap-5 px-4 text-xs uppercase tracking-wider md:grid-cols-3 md:items-center md:px-8">
        <div>
          <p className="text-2xl font-black normal-case">Sadar Bro</p>
          <p className="mt-1 text-zinc-400">EST. 2026 // ANTI-GAMBLING CLUB</p>
        </div>

        <p className="text-zinc-300 md:text-center">
          Dibuat dengan <span className="bg-red-500 px-1 font-black text-white">marah-marah</span> demi kebangkitan dompet.
        </p>

        <div className="flex gap-4 font-black md:justify-end">
          <a href="#" className="transition duration-300 hover:text-red-500">
            Instagram
          </a>
          <a href="#" className="transition duration-300 hover:text-red-500">
            Twitter
          </a>
        </div>
      </div>
    </footer>
  );
}
