import { prisma } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function AdminOrdersPage() {
  const user = await getSessionUser();
  if (!user || user.role !== 'admin') redirect("/");

  const orders = await prisma.order.findMany({
    include: { user: true, payment: true },
    orderBy: { tanggal_pesan: 'desc' }
  });

  return (
    <div className="container mx-auto px-4 py-16">
      <h1 className="text-2xl font-bold mb-8 uppercase tracking-tighter">Daftar Pesanan</h1>
      <div className="space-y-4">
        {orders.map(o => (
          <div key={o.order_id} className="p-6 border border-border bg-white flex justify-between items-center">
            <div>
              <p className="font-bold">{o.kode_pesanan}</p>
              <p className="text-xs text-muted-foreground uppercase">{o.user.nama} - {o.status_pesanan}</p>
            </div>
            <a href={`/admin/orders/${o.order_id}`} className="text-xs uppercase font-bold border-b border-black">Detail</a>
          </div>
        ))}
      </div>
    </div>
  );
}
