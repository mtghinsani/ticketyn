import { prisma } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";
import { redirect, notFound } from "next/navigation";
import Link from "next/link";

export default async function AdminOrderDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const user = await getSessionUser();
  if (!user || user.role !== 'admin') redirect("/");

  const { id } = await params;
  const order = await prisma.order.findUnique({
    where: { order_id: id },
    include: { user: true, payment: true, orderDetails: { include: { category: { include: { concert: true } } } } }
  });

  if (!order) notFound();

  return (
    <div className="container mx-auto px-4 py-16 max-w-2xl">
      <Link href="/admin/orders" className="text-xs font-bold uppercase tracking-widest mb-6 block">&larr; Kembali ke Daftar Pesanan</Link>
      <div className="border border-border p-6 bg-white space-y-4">
        <h1 className="text-xl font-bold uppercase">Detail Pesanan {order.kode_pesanan}</h1>
        <div className="space-y-2 text-sm">
          <p><strong>Pembeli:</strong> {order.user.nama} ({order.user.email})</p>
          <p><strong>Tanggal:</strong> {new Date(order.tanggal_pesan).toLocaleString()}</p>
          <p><strong>Status:</strong> {order.status_pesanan}</p>
          <p><strong>Total:</strong> Rp {order.total_harga.toLocaleString('id-ID')}</p>
          <div className="border-t border-border pt-2 mt-4">
            <strong>Rincian Tiket:</strong>
            {order.orderDetails.map(d => (
              <p key={d.detail_id}>{d.category.concert.nama_konser} - {d.category.nama_kategori} x {d.jumlah}</p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
