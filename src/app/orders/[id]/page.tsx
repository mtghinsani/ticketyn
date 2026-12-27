import { prisma } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";
import { redirect, notFound } from "next/navigation";
import Link from "next/link";

export default async function OrderDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const user = await getSessionUser();
  if (!user) redirect("/login");

  const { id } = await params;
  const order = await prisma.order.findUnique({
    where: { order_id: id },
    include: { payment: true, orderDetails: { include: { category: { include: { concert: true } } } } }
  });

  if (!order || order.user_id !== user.user_id) notFound();

  return (
    <div className="container mx-auto px-4 py-16 max-w-2xl">
      <Link href="/orders" className="text-xs font-bold uppercase tracking-widest mb-6 block">&larr; Kembali ke Riwayat</Link>
      <div className="border border-border p-6 bg-white space-y-6">
        <div>
          <h1 className="text-2xl font-bold uppercase tracking-tighter">Pesanan {order.kode_pesanan}</h1>
          <p className="text-xs text-muted-foreground uppercase">Status: {order.status_pesanan}</p>
          {order.payment?.catatan_penolakan && (
            <div className="mt-2 p-3 bg-red-50 border border-red-200 text-red-700 text-xs">
              <strong>Catatan Penolakan:</strong> {order.payment.catatan_penolakan}
            </div>
          )}
        </div>

        <div className="border-t border-border pt-4">
          <h3 className="font-bold uppercase text-sm mb-2">Detail Tiket</h3>
          {order.orderDetails.map(detail => (
            <div key={detail.detail_id} className="flex justify-between items-center text-sm">
              <span>{detail.category.concert.nama_konser} ({detail.category.nama_kategori}) x {detail.jumlah}</span>
              <span className="font-mono">Rp {detail.subtotal.toLocaleString('id-ID')}</span>
            </div>
          ))}
        </div>

        <div className="border-t border-border pt-4">
          <h3 className="font-bold uppercase text-sm mb-2">Instruksi Pembayaran</h3>
          <p className="text-xs text-muted-foreground">Metode: {order.payment?.metode}</p>
          <p className="text-xs font-bold mt-2">Silakan transfer ke Rekening BCA: 1234567890 a.n. PT Ticketyn Indonesia</p>
        </div>

        {order.payment?.status_pembayaran === 'menunggu_verifikasi' && (
          <form action={`/api/orders/${order.order_id}/pay`} method="POST" className="border-t border-border pt-4 space-y-4">
            <h3 className="font-bold uppercase text-sm">Unggah Bukti Pembayaran</h3>
            <input type="text" name="bukti_pembayaran" placeholder="URL Bukti Pembayaran (Simulasi)" className="w-full p-2 border border-border text-xs" required />
            <button type="submit" className="w-full btn btn-primary py-2 uppercase tracking-widest text-xs font-bold">Kirim Bukti Bayar</button>
          </form>
        )}
      </div>
    </div>
  );
}
