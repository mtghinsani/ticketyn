import { prisma } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function AdminTicketsPage({
  searchParams,
}: {
  searchParams: Promise<{ code?: string }>;
}) {
  const user = await getSessionUser();
  if (!user || user.role !== 'admin') redirect("/");

  const { code } = await searchParams;
  const tickets = await prisma.eTicket.findMany({
    where: code ? { ticket_code: { contains: code } } : {},
    include: { orderDetail: { include: { order: { include: { user: true } } } } }
  });

  return (
    <div className="container mx-auto px-4 py-16">
      <h1 className="text-2xl font-bold mb-8 uppercase tracking-tighter">Daftar E-Ticket</h1>
      <form className="mb-8">
        <input name="code" placeholder="Cari Kode Tiket..." defaultValue={code} className="p-2 border border-border w-full md:w-64" />
        <button className="ml-2 btn btn-primary px-4 py-2 text-xs uppercase">Cari</button>
      </form>
      <div className="space-y-4">
        {tickets.map(t => (
          <div key={t.ticket_id} className="p-6 border border-border bg-white flex justify-between items-center">
            <div>
              <p className="font-mono font-bold text-lg">{t.ticket_code}</p>
              <p className="text-xs text-muted-foreground uppercase">{t.orderDetail.order.user.nama} - {t.ticket_status}</p>
            </div>
            <form action={`/api/admin/tickets/${t.ticket_id}/toggle`} method="POST">
              <button className="text-xs uppercase font-bold border-b border-black">Toggle Status</button>
            </form>
          </div>
        ))}
      </div>
    </div>
  );
}
