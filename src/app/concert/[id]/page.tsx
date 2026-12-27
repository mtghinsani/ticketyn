import { prisma } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";
import { ArrowLeft, Calendar, MapPin, Ticket } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function ConcertDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const user = await getSessionUser();
  const concert = await prisma.concert.findUnique({
    where: { concert_id: id },
    include: { ticketCategories: true },
  });
  
  if (!concert) notFound();
  
  const categories = concert.ticketCategories;

  return (
    <div className="container mx-auto px-4 py-10">
      <Link href="/" className="inline-flex items-center text-xs font-bold uppercase tracking-widest mb-10 hover:text-accent">
        <ArrowLeft className="w-4 h-4 mr-2" /> Kembali ke Katalog
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-7 space-y-8">
          {/* ... (isi sama) ... */}
          <div className="aspect-video bg-muted border border-border">
            <img 
              src={concert.poster_url || ""} 
              alt={concert.nama_konser}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold uppercase tracking-tighter">{concert.nama_konser}</h1>
            <div className="flex flex-wrap gap-6 py-4 border-y border-border">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-accent" />
                <span className="text-sm font-bold uppercase tracking-tight">
                  {new Date(concert.tanggal).toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-accent" />
                <span className="text-sm font-bold uppercase tracking-tight">{concert.lokasi}</span>
              </div>
            </div>
            <div className="prose prose-sm max-w-none pt-4">
              <p className="text-muted-foreground leading-relaxed">{concert.deskripsi}</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="sticky top-24 border border-black p-6 bg-white">
            <h2 className="text-xs font-black uppercase tracking-[0.2em] mb-6 border-b border-border pb-4">Pilih Tiket</h2>
            
            <div className="space-y-4">
              {categories.map(cat => (
                <div key={cat.category_id} className="p-4 border border-border hover:border-black transition-colors group">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="font-bold uppercase text-lg">{cat.nama_kategori}</h3>
                      <p className="text-xs text-muted-foreground uppercase tracking-wider">{cat.kuota} Tiket Tersedia</p>
                    </div>
                    <div className="text-right">
                      <p className="font-mono font-bold text-lg">Rp {cat.harga.toLocaleString('id-ID')}</p>
                    </div>
                  </div>
                  
                  <Link 
                    href={user ? `/checkout?category_id=${cat.category_id}` : "/login"}
                    className={`btn w-full uppercase tracking-widest text-xs font-bold h-12 ${cat.kuota > 0 ? 'btn-primary' : 'bg-muted text-muted-foreground border-border cursor-not-allowed'}`}
                  >
                    {cat.kuota > 0 ? (user ? 'Pilih Tiket' : 'Masuk untuk Memesan') : 'Habis Terjual'}
                  </Link>
                </div>
              ))}
            </div>

            <div className="mt-8 p-4 bg-muted border border-border">
              <div className="flex gap-2">
                <Ticket className="w-4 h-4 text-accent" />
                <p className="text-[10px] text-muted-foreground uppercase font-medium leading-tight">
                  Tiket akan diterbitkan dalam bentuk E-Ticket setelah verifikasi pembayaran manual oleh Admin.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
