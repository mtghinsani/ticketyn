import { prisma } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";

export default async function AdminDashboard() {
  const user = await getSessionUser();
  if (!user || user.role !== 'admin') redirect("/");

  const totalPendapatan = await prisma.order.aggregate({
    where: { status_pesanan: 'terverifikasi' },
    _sum: { total_harga: true }
  });

  const antreanVerifikasi = await prisma.order.count({
    where: { status_pesanan: 'menunggu_verifikasi' }
  });

  const tiketTerjual = await prisma.eTicket.count();

  const konserAktif = await prisma.concert.count({
    where: { status: 'aktif' }
  });

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold uppercase tracking-tighter">Dashboard Admin</h1>
        <Link href="/admin/concerts/new" className="btn btn-primary text-xs uppercase px-4 py-2">Tambah Konser</Link>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="p-6 border border-border bg-white">
          <p className="text-xs uppercase text-muted-foreground">Pendapatan Terverifikasi</p>
          <p className="text-2xl font-mono font-bold">Rp {(totalPendapatan._sum.total_harga || 0).toLocaleString('id-ID')}</p>
        </div>
        <div className="p-6 border border-border bg-white">
          <p className="text-xs uppercase text-muted-foreground">Antrean Verifikasi</p>
          <p className="text-2xl font-mono font-bold">{antreanVerifikasi}</p>
        </div>
        <div className="p-6 border border-border bg-white">
          <p className="text-xs uppercase text-muted-foreground">Tiket Terjual</p>
          <p className="text-2xl font-mono font-bold">{tiketTerjual}</p>
        </div>
        <div className="p-6 border border-border bg-white">
          <p className="text-xs uppercase text-muted-foreground">Konser Aktif</p>
          <p className="text-2xl font-mono font-bold">{konserAktif}</p>
        </div>
      </div>
    </div>
  );
}
