import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { getSessionUser } from '@/lib/auth';

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const user = await getSessionUser();
    if (!user || user.role !== 'admin') return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const { id } = await params;
    const body = await request.formData();
    const catatan = body.get('catatan') as string;

    await prisma.$transaction(async (tx) => {
      const payment = await tx.payment.findUnique({
        where: { payment_id: id },
        include: { order: { include: { orderDetails: true } } }
      });
      if (!payment) throw new Error('Pembayaran tidak ditemukan');

      await tx.payment.update({
        where: { payment_id: id },
        data: { status_pembayaran: 'ditolak', catatan_penolakan: catatan }
      });

      await tx.order.update({
        where: { order_id: payment.order_id },
        data: { status_pesanan: 'ditolak' }
      });

      for (const detail of payment.order.orderDetails) {
        await tx.ticketCategory.update({
          where: { category_id: detail.category_id },
          data: { kuota: { increment: detail.jumlah } }
        });
      }
    });

    return NextResponse.redirect(new URL('/admin/payments', process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'));
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
