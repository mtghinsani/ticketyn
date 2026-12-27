import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { getSessionUser } from '@/lib/auth';

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const user = await getSessionUser();
    if (!user || user.role !== 'admin') return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const { id } = await params;

    await prisma.$transaction(async (tx) => {
      const payment = await tx.payment.findUnique({
        where: { payment_id: id },
        include: { order: { include: { orderDetails: true } } }
      });
      if (!payment) throw new Error('Pembayaran tidak ditemukan');

      await tx.payment.update({
        where: { payment_id: id },
        data: { status_pembayaran: 'disetujui', waktu_verifikasi: new Date() }
      });

      await tx.order.update({
        where: { order_id: payment.order_id },
        data: { status_pesanan: 'terverifikasi' }
      });

      // Buat E-Ticket
      for (const detail of payment.order.orderDetails) {
        await tx.eTicket.create({
          data: {
            detail_id: detail.detail_id,
            ticket_code: `ETCK-${Date.now().toString().slice(-8)}`,
            qr_code: 'https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=SIMULASI',
            ticket_status: 'aktif'
          }
        });
      }
    });

    return NextResponse.redirect(new URL('/admin/payments', process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'));
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
