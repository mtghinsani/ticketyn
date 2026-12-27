import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { getSessionUser } from '@/lib/auth';

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const user = await getSessionUser();
    if (!user || user.role !== 'admin') return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const { id } = await params;
    const concert = await prisma.concert.findUnique({ where: { concert_id: id } });
    if (!concert) return NextResponse.json({ error: 'Konser tidak ditemukan' }, { status: 404 });

    await prisma.concert.update({
      where: { concert_id: id },
      data: { status: concert.status === 'aktif' ? 'nonaktif' : 'aktif' }
    });

    return NextResponse.redirect(new URL('/admin/concerts', process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'));
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
