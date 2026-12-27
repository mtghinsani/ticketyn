import { prisma } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";
import { redirect } from "next/navigation";
import { Search } from "lucide-react";
import Link from "next/link";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; city?: string }>;
}) {
  const user = await getSessionUser();
  if (user?.role === 'admin') redirect('/admin');

  const { q, city } = await searchParams;

  let concerts = await prisma.concert.findMany({
    where: { status: "aktif" }, // sesuaikan "active" / "aktif" dengan seed Prisma kamu
    include: { ticketCategories: true },
  });

  if (q) {
    concerts = concerts.filter(
      (c) =>
        c.nama_konser.toLowerCase().includes(q.toLowerCase()) ||
        c.lokasi.toLowerCase().includes(q.toLowerCase())
    );
  }

  if (city && city !== "Semua") {
    concerts = concerts.filter((c) =>
      c.lokasi.toLowerCase().includes(city.toLowerCase())
    );
  }

  const cities = ["Semua", "Jakarta", "Bandung", "Surabaya", "Bali"];

  return (
    <div className="container mx-auto px-4 py-10">
      <section className="mb-12">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-8 max-w-2xl uppercase">
          Tiket Konser Paling{" "}
          <span className="text-accent underline decoration-4 underline-offset-8">
            Dicari
          </span>
          .
        </h1>

        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <form>
              <input
                name="q"
                type="text"
                placeholder="Cari konser atau artis..."
                defaultValue={q}
                className="w-full pl-10 pr-4 py-3 border border-border bg-white focus:outline-none focus:border-black text-sm"
              />
            </form>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0">
            {cities.map((c) => (
              <Link
                key={c}
                href={`/?city=${c}${q ? `&q=${q}` : ""}`}
                className={`px-4 py-2 text-xs font-bold uppercase border transition-colors whitespace-nowrap ${
                  city === c || (!city && c === "Semua")
                    ? "bg-black text-white border-black"
                    : "border-border bg-white hover:border-black"
                }`}
              >
                {c}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {concerts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {concerts.map((concert) => {
            const categories = concert.ticketCategories;
            const minPrice =
              categories.length > 0
                ? Math.min(...categories.map((cat) => cat.harga))
                : 0;

            return (
              <Link
                key={concert.concert_id}
                href={`/concert/${concert.concert_id}`}
                className="group"
              >
                <div className="card h-full border-none bg-transparent">
                  <div className="relative aspect-video mb-4 bg-muted overflow-hidden border border-border">
                    <img
                      src={concert.poster_url ?? ""}
                      alt={concert.nama_konser}
                      className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-4 left-4 bg-white px-2 py-1 text-[10px] font-black uppercase tracking-widest border border-black">
                      {new Date(concert.tanggal).toLocaleDateString("id-ID", {
                        day: "numeric",
                        month: "short",
                      })}
                    </div>
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-xl font-bold uppercase leading-none tracking-tight group-hover:text-accent transition-colors">
                      {concert.nama_konser}
                    </h3>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider">
                      {concert.lokasi}
                    </p>
                    <div className="pt-2 flex items-baseline gap-2">
                      <span className="text-[10px] font-bold uppercase text-muted-foreground">
                        Mulai dari
                      </span>
                      <span className="font-mono font-bold text-sm">
                        Rp {minPrice.toLocaleString("id-ID")}
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      ) : (
        <div className="py-20 text-center border-2 border-dashed border-border">
          <p className="text-sm text-muted-foreground uppercase tracking-widest">
            Tidak ada konser ditemukan.
          </p>
        </div>
      )}
    </div>
  );
}