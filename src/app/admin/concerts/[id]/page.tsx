import { prisma } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";
import { redirect, notFound } from "next/navigation";
import Link from "next/link";

export default async function AdminConcertDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const user = await getSessionUser();
  if (!user || user.role !== 'admin') redirect("/");

  const { id } = await params;
  const concert = await prisma.concert.findUnique({
    where: { concert_id: id },
    include: { ticketCategories: true }
  });

  if (!concert) notFound();

  return (
    <div className="container mx-auto px-4 py-16 max-w-2xl">
      <Link href="/admin/concerts" className="text-xs font-bold uppercase tracking-widest mb-6 block">&larr; Kembali ke Daftar Konser</Link>
      <div className="border border-border p-6 bg-white space-y-4">
        <h1 className="text-xl font-bold uppercase">{concert.nama_konser}</h1>
        <div className="space-y-2 text-sm">
          <p><strong>Lokasi:</strong> {concert.lokasi}</p>
          <p><strong>Tanggal:</strong> {new Date(concert.tanggal).toLocaleDateString()}</p>
          <p><strong>Status:</strong> {concert.status}</p>
          <p><strong>Deskripsi:</strong> {concert.deskripsi}</p>
          <div className="border-t border-border pt-2 mt-4">
            <strong>Kategori Tiket:</strong>
            {concert.ticketCategories.map(c => (
              <p key={c.category_id}>{c.nama_kategori} - Rp {c.harga.toLocaleString('id-ID')} (Kuota: {c.kuota})</p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
