'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function CheckoutForm({ category, user }: { category: any; user: any }) {
  const [jumlah, setJumlah] = useState(1);
  const [metode, setMetode] = useState('Transfer Bank (BCA)');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  const total = jumlah * category.harga;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const res = await fetch('/api/orders', {
      method: 'POST',
      body: JSON.stringify({ category_id: category.category_id, jumlah, metode }),
      headers: { 'Content-Type': 'application/json' },
    });

    const data = await res.json();
    setLoading(false);

    if (res.ok) {
      router.push(`/orders/${data.order_id}`);
    } else {
      setError(data.error || 'Gagal memproses pesanan');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && <p className="text-red-500 text-sm">{error}</p>}
      <div>
        <label className="block text-xs uppercase font-bold mb-2">Jumlah Tiket</label>
        <input 
          type="number" 
          min="1" 
          max={Math.min(category.kuota, 5)} 
          value={jumlah} 
          onChange={e => setJumlah(Number(e.target.value))}
          className="w-full p-3 border border-border"
        />
      </div>

      <div>
        <label className="block text-xs uppercase font-bold mb-2">Metode Pembayaran</label>
        <select 
          value={metode} 
          onChange={e => setMetode(e.target.value)}
          className="w-full p-3 border border-border bg-white"
        >
          <option>Transfer Bank (BCA)</option>
          <option>Transfer Bank (Mandiri)</option>
          <option>QRIS</option>
        </select>
      </div>

      <div className="border-t border-border pt-4 flex justify-between items-baseline">
        <span className="text-xs uppercase font-bold">Total Pembayaran</span>
        <span className="font-mono font-bold text-xl">Rp {total.toLocaleString('id-ID')}</span>
      </div>

      <button 
        type="submit" 
        disabled={loading}
        className="w-full btn btn-primary py-3 uppercase tracking-widest text-xs font-bold"
      >
        {loading ? 'Memproses...' : 'Buat Pesanan'}
      </button>
    </form>
  );
}
