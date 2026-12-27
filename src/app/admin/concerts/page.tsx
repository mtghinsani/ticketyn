import { prisma } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";

export default async function AdminConcertsPage() {
  const user = await getSessionUser();
  if (!user || user.role !== 'admin') redirect("/");

  const concerts = await prisma.concert.findMany({
    orderBy: { tanggal: 'asc' }
  });

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold uppercase tracking-tighter">CRUD Konser</h1>
        <Link href="/admin/concerts/new" className="btn btn-primary text-xs uppercase px-4 py-2">Tambah Konser</Link>
      </div>
      <div className="space-y-4">
        {concerts.map(c => (
          <div key={c.concert_id} className="p-6 border border-border bg-white flex justify-between items-center">
            <div>
              <p className="font-bold">{c.nama_konser}</p>
              <p className="text-xs text-muted-foreground uppercase">{c.lokasi} | {c.status} | {new Date(c.tanggal).toLocaleDateString()}</p>
            </div>
            <div className="flex gap-4 items-center">
              <Link href={`/admin/concerts/${c.concert_id}`} className="text-xs uppercase font-bold border-b border-black">Detail</Link>
              <Link href={`/admin/concerts/${c.concert_id}/edit`} className="text-xs uppercase font-bold border-b border-black">Edit</Link>
              <form action={`/api/admin/concerts/${c.concert_id}/toggle`} method="POST">
                <button className={`text-xs uppercase font-bold px-2 py-1 border ${c.status === 'aktif' ? 'border-red-600 text-red-600' : 'border-green-600 text-green-600'}`}>
                  {c.status === 'aktif' ? 'Nonaktifkan' : 'Aktifkan'}
                </button>
              </form>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
