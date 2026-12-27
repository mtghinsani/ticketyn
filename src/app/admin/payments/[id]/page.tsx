import { prisma } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";
import { redirect, notFound } from "next/navigation";
import Link from "next/link";

export default async function PaymentDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const user = await getSessionUser();
  if (!user || user.role !== 'admin') redirect("/");

  const { id } = await params;
  const payment = await prisma.payment.findUnique({
    where: { payment_id: id },
    include: { order: { include: { user: true, orderDetails: { include: { category: { include: { concert: true } } } } } } }
  });

  if (!payment) notFound();

  return (
    <div className="container mx-auto px-4 py-16 max-w-2xl">
      <Link href="/admin/payments" className="text-xs font-bold uppercase tracking-widest mb-6 block">&larr; Kembali ke Daftar Pembayaran</Link>
      <div className="border border-border p-6 bg-white space-y-4">
        <h1 className="text-xl font-bold uppercase">Detail Pembayaran</h1>
        <div className="space-y-2 text-sm">
          <p><strong>ID Pesanan:</strong> {payment.order.kode_pesanan}</p>
          <p><strong>Pembeli:</strong> {payment.order.user.nama}</p>
          <p><strong>Email:</strong> {payment.order.user.email}</p>
          <p><strong>Metode:</strong> {payment.metode}</p>
          <p><strong>Total:</strong> Rp {payment.order.total_harga.toLocaleString('id-ID')}</p>
          <p><strong>Status:</strong> {payment.status_pembayaran}</p>
          {payment.bukti_pembayaran && (
            <p><strong>Bukti:</strong> <a href={payment.bukti_pembayaran} target="_blank" className="underline text-accent">Lihat Gambar</a></p>
          )}
        </div>
        <div className="border-t border-border pt-4 flex gap-2">
          <form action={`/api/admin/payments/${payment.payment_id}/approve`} method="POST">
            <button className="btn btn-primary text-xs uppercase px-4 py-2">Setujui</button>
          </form>
          <div className="flex-1">
            <form action={`/api/admin/payments/${payment.payment_id}/reject`} method="POST" className="flex flex-col gap-2">
              <textarea name="catatan" placeholder="Alasan penolakan..." className="w-full p-2 border border-border text-xs" required />
              <button type="submit" className="bg-red-600 text-white text-xs uppercase px-4 py-2">Tolak</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
