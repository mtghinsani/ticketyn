import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { getSessionUser } from '@/lib/auth';

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const user = await getSessionUser();
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const { id } = await params;
    const { bukti_pembayaran } = await request.json();

    await prisma.payment.update({
      where: { order_id: id },
      data: { bukti_pembayaran, status_pembayaran: 'menunggu_verifikasi' }
    });

    await prisma.order.update({
      where: { order_id: id },
      data: { status_pesanan: 'menunggu_verifikasi' }
    });

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
