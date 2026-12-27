import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  await prisma.eTicket.deleteMany();
  await prisma.payment.deleteMany();
  await prisma.orderDetail.deleteMany();
  await prisma.order.deleteMany();
  await prisma.ticketCategory.deleteMany();
  await prisma.concert.deleteMany();
  await prisma.user.deleteMany();

  const passwordAdmin = await bcrypt.hash('rakaadmin123', 10);
  const passwordBuyer = await bcrypt.hash('nadiabuyer123', 10);

  const admin = await prisma.user.create({
    data: { nama: 'Raka Admin', email: 'raka.admin@ticketyn.id', password_hash: passwordAdmin, role: 'admin' }
  });

  const buyer = await prisma.user.create({
    data: { nama: 'Nadia Buyer', email: 'nadia@ticketyn.id', password_hash: passwordBuyer, role: 'buyer' }
  });

  const c1 = await prisma.concert.create({
    data: {
      nama_konser: 'Synchronize Fest 2024',
      deskripsi: 'Festival musik multi-genre tahunan merayakan keberagaman jenis musik hidup di Indonesia.',
      tanggal: new Date('2024-10-04'),
      lokasi: 'Gambir Expo Kemayoran, Jakarta',
      poster_url: 'https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?auto=format&fit=crop&w=800&q=80',
      status: 'aktif'
    }
  });

  const c2 = await prisma.concert.create({
    data: {
      nama_konser: 'Djakarta Warehouse Project (DWP) 2024',
      deskripsi: 'Festival musik tari elektronik terbesar di Asia Tenggara.',
      tanggal: new Date('2024-12-13'),
      lokasi: 'JIEXPO Kemayoran, Jakarta',
      poster_url: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=800&q=80',
      status: 'aktif'
    }
  });

  const c3 = await prisma.concert.create({
    data: {
      nama_konser: 'Java Jazz Festival 2024',
      deskripsi: 'Festival jazz internasional yang menghadirkan musisi legenda dunia dan tanah air.',
      tanggal: new Date('2024-05-24'),
      lokasi: 'JIEXPO Kemayoran, Jakarta',
      poster_url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=800&q=80',
      status: 'aktif'
    }
  });

  const c4 = await prisma.concert.create({
    data: {
      nama_konser: 'Pesta Pora 2024',
      deskripsi: 'Selebrasi musik Indonesia penuh warna dan kegembiraan.',
      tanggal: new Date('2024-09-20'),
      lokasi: 'JIEXPO Kemayoran, Jakarta',
      poster_url: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=800&q=80',
      status: 'aktif'
    }
  });

  for (const concert of [c1, c2, c3, c4]) {
    await prisma.ticketCategory.createMany({
      data: [
        { concert_id: concert.concert_id, nama_kategori: 'Regular', harga: 450000, kuota: 150, status: 'tersedia' },
        { concert_id: concert.concert_id, nama_kategori: 'Festival', harga: 850000, kuota: 80, status: 'tersedia' },
        { concert_id: concert.concert_id, nama_kategori: 'VIP', harga: 1750000, kuota: 25, status: 'tersedia' }
      ]
    });
  }

  const cat = await prisma.ticketCategory.findFirst({ where: { nama_kategori: 'Festival' } });
  if (cat) {
    await prisma.order.create({
      data: {
        user_id: buyer.user_id,
        kode_pesanan: 'TKT-2024-001',
        total_harga: cat.harga * 2,
        status_pesanan: 'menunggu_pembayaran',
        orderDetails: {
          create: {
            category_id: cat.category_id,
            jumlah: 2,
            harga_tiket: cat.harga,
            subtotal: cat.harga * 2
          }
        },
        payment: {
          create: {
            metode: 'Transfer Bank (BCA)',
            status_pembayaran: 'menunggu_verifikasi'
          }
        }
      }
    });

    await prisma.order.create({
      data: {
        user_id: buyer.user_id,
        kode_pesanan: 'TKT-2024-002',
        total_harga: cat.harga,
        status_pesanan: 'menunggu_verifikasi',
        orderDetails: {
          create: {
            category_id: cat.category_id,
            jumlah: 1,
            harga_tiket: cat.harga,
            subtotal: cat.harga
          }
        },
        payment: {
          create: {
            metode: 'QRIS',
            bukti_pembayaran: '/uploads/sample-proof.jpg',
            status_pembayaran: 'menunggu_verifikasi'
          }
        }
      }
    });

    const ord3 = await prisma.order.create({
      data: {
        user_id: buyer.user_id,
        kode_pesanan: 'TKT-2024-003',
        total_harga: cat.harga,
        status_pesanan: 'terverifikasi',
        orderDetails: {
          create: {
            category_id: cat.category_id,
            jumlah: 1,
            harga_tiket: cat.harga,
            subtotal: cat.harga
          }
        },
        payment: {
          create: {
            metode: 'Transfer Bank (Mandiri)',
            bukti_pembayaran: '/uploads/sample-proof-2.jpg',
            status_pembayaran: 'disetujui',
            waktu_verifikasi: new Date()
          }
        }
      }
    });

    const detail3 = await prisma.orderDetail.findFirst({ where: { order_id: ord3.order_id } });
    if (detail3) {
      await prisma.eTicket.create({
        data: {
          detail_id: detail3.detail_id,
          ticket_code: 'ETCK-2024-9999',
          qr_code: 'https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=ETCK-2024-9999',
          ticket_status: 'aktif'
        }
      });
    }
  }

  console.log('Seed database sukses dengan 7 entitas dan data lengkap!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
