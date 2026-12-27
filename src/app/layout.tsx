import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { getSessionUser } from "@/lib/auth";

const sans = Plus_Jakarta_Sans({ 
  subsets: ["latin"], 
  variable: "--font-sans",
  display: 'swap'
});

const mono = Space_Grotesk({ 
  subsets: ["latin"], 
  variable: "--font-mono",
  display: 'swap'
});

export const metadata: Metadata = {
  title: "Ticketyn — Concert Ticketing Platform",
  description: "Platform pemesanan dan pengelolaan tiket konser.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const user = await getSessionUser();

  return (
    <html lang="id">
      <body className={`${sans.variable} ${mono.variable} font-sans antialiased text-foreground bg-background`}>
        <header className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-sm">
          <div className="container mx-auto px-4 h-16 flex items-center justify-between">
            <Link href="/" className="text-xl font-bold tracking-tighter uppercase">
              Ticketyn<span className="text-accent">.</span>
            </Link>
            
            <nav className="hidden md:flex items-center space-x-8 text-sm font-medium">
              {user?.role === 'admin' ? (
                <>
                  <Link href="/admin" className="hover:text-accent text-accent font-semibold">Dashboard</Link>
                  <Link href="/admin/concerts" className="hover:text-accent">Konser</Link>
                  <Link href="/admin/payments" className="hover:text-accent">Pembayaran</Link>
                  <Link href="/admin/orders" className="hover:text-accent">Pesanan</Link>
                  <Link href="/admin/tickets" className="hover:text-accent">Tiket</Link>
                </>
              ) : (
                <Link href="/" className="hover:text-accent">Jelajah</Link>
              )}
              {user?.role === 'buyer' && (
                <>
                  <Link href="/orders" className="hover:text-accent">Pesanan</Link>
                  <Link href="/tickets" className="hover:text-accent">Tiket</Link>
                </>
              )}
            </nav>

            <div className="flex items-center space-x-4">
              {user ? (
                <div className="flex items-center space-x-4">
                  <span className="text-xs text-muted-foreground hidden sm:inline">Halo, {user.nama}</span>
                  <form action="/api/auth/logout" method="POST">
                    <button type="submit" className="text-xs uppercase tracking-wider font-bold border-b border-black">Keluar</button>
                  </form>
                </div>
              ) : (
                <div className="flex items-center space-x-3">
                  <Link href="/login" className="text-xs uppercase tracking-widest font-semibold px-4 py-2 border border-black hover:bg-black hover:text-white transition-colors">Masuk</Link>
                  <Link href="/register" className="btn btn-primary text-xs uppercase tracking-widest px-4 py-2">Daftar</Link>
                </div>
              )}
            </div>
          </div>
        </header>
        <main>{children}</main>
        <footer className="border-t border-border mt-20 py-10 bg-white">
          <div className="container mx-auto px-4 text-center">
            <p className="text-xs text-muted-foreground uppercase tracking-widest">© 2024 Ticketyn — Prototipe Akademik</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
