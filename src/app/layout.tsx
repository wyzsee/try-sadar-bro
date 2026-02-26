import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sadar Bro",
  description: "Edukasi anti-judol dengan pendekatan satir dan gamifikasi.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className="antialiased">{children}</body>
    </html>
  );
}
