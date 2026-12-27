import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { getSessionUser } from '@/lib/auth';

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const user = await getSessionUser();
    if (!user || user.role !== 'admin') return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const { id } = await params;
    const ticket = await prisma.eTicket.findUnique({ where: { ticket_id: id } });
    if (!ticket) return NextResponse.json({ error: 'Tiket tidak ditemukan' }, { status: 404 });

    await prisma.eTicket.update({
      where: { ticket_id: id },
      data: { ticket_status: ticket.ticket_status === 'aktif' ? 'nonaktif' : 'aktif' }
    });

    return NextResponse.redirect(new URL('/admin/tickets', process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'));
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
