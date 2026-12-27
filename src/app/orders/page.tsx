import { prisma } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";

export default async function OrdersPage() {
  const user = await getSessionUser();
  if (!user) redirect("/login");

  const orders = await prisma.order.findMany({
    where: { user_id: user.user_id },
    orderBy: { tanggal_pesan: 'desc' },
    include: { payment: true }
  });

  return (
    <div className="container mx-auto px-4 py-16">
      <h1 className="text-2xl font-bold mb-8 uppercase tracking-tighter">Riwayat Pesanan</h1>
      <div className="space-y-4">
        {orders.map(order => (
          <div key={order.order_id} className="p-6 border border-border bg-white flex justify-between items-center">
            <div>
              <p className="font-bold text-lg">{order.kode_pesanan}</p>
              <p className="text-xs text-muted-foreground uppercase">{order.status_pesanan} | Rp {order.total_harga.toLocaleString('id-ID')}</p>
            </div>
            <Link href={`/orders/${order.order_id}`} className="btn btn-primary text-xs uppercase tracking-widest px-4 py-2">
              Detail
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
