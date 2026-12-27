import { prisma } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";

export default async function AdminPaymentsPage() {
  const user = await getSessionUser();
  if (!user || user.role !== 'admin') redirect("/");

  const payments = await prisma.payment.findMany({
    where: { status_pembayaran: 'menunggu_verifikasi' },
    include: { order: { include: { user: true, orderDetails: { include: { category: true } } } } }
  });

  return (
    <div className="container mx-auto px-4 py-16">
      <h1 className="text-2xl font-bold mb-8 uppercase tracking-tighter">Verifikasi Pembayaran</h1>
      <div className="space-y-4">
        {payments.map(pay => (
          <div key={pay.payment_id} className="p-6 border border-border bg-white flex justify-between items-center">
            <div>
              <p className="font-bold">{pay.order.kode_pesanan}</p>
              <p className="text-xs text-muted-foreground uppercase">{pay.order.user.nama} - {pay.metode}</p>
            </div>
            <div className="flex gap-2">
              <Link href={`/admin/payments/${pay.payment_id}`} className="text-xs uppercase font-bold border-b border-black">Detail</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
