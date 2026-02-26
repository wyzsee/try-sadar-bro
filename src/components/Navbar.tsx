import Link from "next/link";

const tickerText = "STOP JUDOL // RUNGKAD TERUS // MISKIN FOREVER // SADAR BRO //";

const menuItems = ["Judol", "Pinjol", "Taubat"];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b-2 border-black bg-white">
      <div className="border-b-2 border-black bg-black py-1">
        <p className="overflow-hidden whitespace-nowrap text-[10px] font-black uppercase tracking-widest text-red-500 md:text-xs">
          {Array.from({ length: 3 }, (_, i) => (
            <span key={i} className="mr-6">
              {tickerText}
            </span>
          ))}
        </p>
      </div>

      <div className="container mx-auto flex items-center justify-between px-4 py-4 md:px-8">
        <Link href="/" className="text-2xl font-black tracking-tight md:text-3xl">
          Sadar Bro
        </Link>

        <div className="flex items-center gap-3 md:gap-8">
          <nav>
            <ul className="flex items-center gap-3 text-xs font-black uppercase tracking-widest md:gap-6 md:text-sm">
              {menuItems.map((item) => (
                <li key={item}>
                  <button
                    type="button"
                    className={
                      item === "Judol"
                        ? "border-b-2 border-red-500 pb-1 text-red-500"
                        : "text-black transition duration-300 hover:text-red-500"
                    }
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <button
            type="button"
            className="rounded-none border-2 border-red-500 px-3 py-2 text-[10px] font-black uppercase tracking-widest text-red-500 transition duration-300 hover:bg-red-500 hover:text-white md:px-5 md:text-xs"
          >
            Login
          </button>
        </div>
      </div>
    </header>
  );
}
