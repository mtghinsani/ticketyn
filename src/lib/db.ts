import fs from 'fs';
import path from 'path';

const DB_PATH = path.join(process.cwd(), 'db.json');

export type User = {
  user_id: string;
  nama: string;
  email: string;
  password_hash: string;
  role: 'buyer' | 'admin';
};

export type Concert = {
  concert_id: string;
  nama_konser: string;
  deskripsi: string;
  tanggal: string;
  lokasi: string;
  status: 'active' | 'inactive';
  image_url?: string;
};

export type TicketCategory = {
  category_id: string;
  concert_id: string;
  nama_kategori: string;
  harga: number;
  kuota: number;
  status: 'available' | 'sold_out';
};

export type Order = {
  order_id: string;
  user_id: string;
  kode_pesanan: string;
  tanggal_pesan: string;
  total_harga: number;
  status_pesanan: 'Menunggu Pembayaran' | 'Menunggu Verifikasi' | 'Terverifikasi' | 'Ditolak';
};

export type OrderDetail = {
  detail_id: string;
  order_id: string;
  category_id: string;
  jumlah: number;
  harga_tiket: number;
  subtotal: number;
};

export type Payment = {
  payment_id: string;
  order_id: string;
  metode: string;
  bukti_pembayaran: string;
  status_pembayaran: 'Menunggu Verifikasi' | 'Terverifikasi' | 'Ditolak';
  waktu_verifikasi?: string;
};

export type ETicket = {
  ticket_id: string;
  detail_id: string;
  ticket_code: string;
  qr_code: string;
  ticket_status: 'valid' | 'used';
  issued_at: string;
};

export type Database = {
  USERS: User[];
  CONCERTS: Concert[];
  TICKET_CATEGORIES: TicketCategory[];
  ORDERS: Order[];
  ORDER_DETAILS: OrderDetail[];
  PAYMENTS: Payment[];
  E_TICKETS: ETicket[];
};

export function getDb(): Database {
  if (!fs.existsSync(DB_PATH)) {
    const initialDb: Database = {
      USERS: [
        { user_id: '1', nama: 'Nadia', email: 'nadia@ticketyn.id', password_hash: 'password123', role: 'buyer' },
        { user_id: '2', nama: 'Raka Admin', email: 'raka.admin@ticketyn.id', password_hash: 'admin123', role: 'admin' }
      ],
      CONCERTS: [
        { 
          concert_id: 'c1', 
          nama_konser: 'Tulus: Tur Manusia 2024', 
          deskripsi: 'Tur album terbaru Tulus "Manusia" menyapa penggemar di Jakarta.', 
          tanggal: '2024-05-15', 
          lokasi: 'Istora Senayan, Jakarta', 
          status: 'active',
          image_url: 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&q=80&w=800'
        },
        { 
          concert_id: 'c2', 
          nama_konser: 'Sheila on 7: Tunggu Aku di Bandung', 
          deskripsi: 'Konser tunggal Sheila on 7 yang paling dinantikan di Kota Kembang.', 
          tanggal: '2024-06-20', 
          lokasi: 'Eldorado Dome, Bandung', 
          status: 'active',
          image_url: 'https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?auto=format&fit=crop&q=80&w=800'
        }
      ],
      TICKET_CATEGORIES: [
        { category_id: 'cat1', concert_id: 'c1', nama_kategori: 'Festival', harga: 550000, kuota: 100, status: 'available' },
        { category_id: 'cat2', concert_id: 'c1', nama_kategori: 'VIP', harga: 1250000, kuota: 20, status: 'available' },
        { category_id: 'cat3', concert_id: 'c2', nama_kategori: 'Festival', harga: 450000, kuota: 150, status: 'available' },
        { category_id: 'cat4', concert_id: 'c2', nama_kategori: 'VIP', harga: 950000, kuota: 30, status: 'available' }
      ],
      ORDERS: [],
      ORDER_DETAILS: [],
      PAYMENTS: [],
      E_TICKETS: []
    };
    fs.writeFileSync(DB_PATH, JSON.stringify(initialDb, null, 2));
    return initialDb;
  }
  return JSON.parse(fs.readFileSync(DB_PATH, 'utf-8'));
}

export function saveDb(db: Database) {
  fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2));
}
