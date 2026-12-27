import { prisma } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";
import { redirect } from "next/navigation";
import TicketCard from "@/components/TicketCard";

export default async function TicketsPage() {
  const user = await getSessionUser();
  if (!user) redirect("/login");

  const eTickets = await prisma.eTicket.findMany({
    where: {
      orderDetail: {
        order: { user_id: user.user_id }
      }
    },
    include: {
      orderDetail: {
        include: {
          category: {
            include: { concert: true }
          }
        }
      }
    }
  });

  return (
    <div className="container mx-auto px-4 py-16">
      <h1 className="text-2xl font-bold mb-8 uppercase tracking-tighter">E-Ticket Saya</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {eTickets.map(t => (
          <TicketCard key={t.ticket_id} ticket={t} />
        ))}
      </div>
    </div>
  );
}
