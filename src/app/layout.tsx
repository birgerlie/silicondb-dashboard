import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SiliconDB Dashboard",
  description: "Real-time dashboard for SiliconDB",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="bg-zinc-950 text-zinc-100 min-h-screen">
        <nav className="border-b border-zinc-800 px-6 py-3 flex items-center gap-6">
          <a href="/" className="text-lg font-bold text-white">SiliconDB</a>
          <a href="/search" className="text-zinc-400 hover:text-white">Search</a>
          <a href="/graph" className="text-zinc-400 hover:text-white">Graph</a>
          <a href="/triples" className="text-zinc-400 hover:text-white">Triples</a>
          <a href="/beliefs" className="text-zinc-400 hover:text-white">Beliefs</a>
          <a href="/ontology" className="text-zinc-400 hover:text-white">Ontology</a>
        </nav>
        <main className="p-6">{children}</main>
      </body>
    </html>
  );
}
