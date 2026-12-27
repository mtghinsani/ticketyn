import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { getSessionUser } from '@/lib/auth';

export async function POST(request: Request) {
  try {
    const user = await getSessionUser();
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const { category_id, jumlah, metode } = await request.json();
    if (!category_id || !jumlah) return NextResponse.json({ error: 'Data tidak lengkap' }, { status: 400 });

    const result = await prisma.$transaction(async (tx) => {
      const category = await tx.ticketCategory.findUnique({ where: { category_id } });
      if (!category || category.kuota < jumlah) {
        throw new Error('Kuota tiket tidak mencukupi');
      }

      await tx.ticketCategory.update({
        where: { category_id },
        data: { kuota: category.kuota - jumlah }
      });

      const total_harga = category.harga * jumlah;
      const kode_pesanan = `TKT-${Date.now().toString().slice(-6)}`;

      const order = await tx.order.create({
        data: {
          user_id: user.user_id,
          kode_pesanan,
          total_harga,
          status_pesanan: 'menunggu_pembayaran',
          orderDetails: {
            create: {
              category_id,
              jumlah,
              harga_tiket: category.harga,
              subtotal: total_harga
            }
          },
          payment: {
            create: {
              metode,
              status_pembayaran: 'menunggu_verifikasi'
            }
          }
        }
      });

      return order;
    });

    return NextResponse.json({ success: true, order_id: result.order_id });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Server error' }, { status: 500 });
  }
}
