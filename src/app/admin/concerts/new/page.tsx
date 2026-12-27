import { prisma } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function AddConcertPage() {
  const user = await getSessionUser();
  if (!user || user.role !== 'admin') redirect("/");

  async function createConcert(formData: FormData) {
    "use server";
    const nama_konser = formData.get("nama") as string;
    const tanggal = new Date(formData.get("tanggal") as string);
    const lokasi = formData.get("lokasi") as string;
    const deskripsi = formData.get("deskripsi") as string;
    const poster_url = formData.get("poster") as string;

    await prisma.concert.create({
      data: { nama_konser, tanggal, lokasi, deskripsi, poster_url, status: 'aktif' }
    });
    redirect('/admin/concerts');
  }

  return (
    <div className="container mx-auto px-4 py-16 max-w-xl">
      <h1 className="text-2xl font-bold mb-8 uppercase tracking-tighter">Tambah Konser</h1>
      <form action={createConcert} className="space-y-4 border border-border p-6 bg-white">
        <input name="nama" placeholder="Nama Konser" className="w-full p-2 border border-border" required />
        <input name="tanggal" type="date" className="w-full p-2 border border-border" required />
        <input name="lokasi" placeholder="Lokasi" className="w-full p-2 border border-border" required />
        <input name="poster" placeholder="Poster URL" className="w-full p-2 border border-border" />
        <textarea name="deskripsi" placeholder="Deskripsi" className="w-full p-2 border border-border h-32" required />
        <button type="submit" className="w-full btn btn-primary py-2 uppercase tracking-widest text-xs font-bold">Simpan</button>
      </form>
    </div>
  );
}
