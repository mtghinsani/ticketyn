import { prisma } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function EditConcertPage({ params }: { params: Promise<{ id: string }> }) {
  const user = await getSessionUser();
  if (!user || user.role !== 'admin') redirect("/");

  const { id } = await params;
  const concert = await prisma.concert.findUnique({ where: { concert_id: id } });
  if (!concert) redirect("/admin/concerts");

  async function updateConcert(formData: FormData) {
    "use server";
    const nama_konser = formData.get("nama") as string;
    const tanggal = new Date(formData.get("tanggal") as string);
    const lokasi = formData.get("lokasi") as string;
    const deskripsi = formData.get("deskripsi") as string;
    const poster_url = formData.get("poster") as string;

    await prisma.concert.update({
      where: { concert_id: id },
      data: { nama_konser, tanggal, lokasi, deskripsi, poster_url }
    });
    redirect('/admin/concerts');
  }

  return (
    <div className="container mx-auto px-4 py-16 max-w-xl">
      <h1 className="text-2xl font-bold mb-8 uppercase tracking-tighter">Edit Konser</h1>
      <form action={updateConcert} className="space-y-4 border border-border p-6 bg-white">
        <input name="nama" defaultValue={concert.nama_konser} className="w-full p-2 border border-border" required />
        <input name="tanggal" type="date" defaultValue={concert.tanggal.toISOString().split('T')[0]} className="w-full p-2 border border-border" required />
        <input name="lokasi" defaultValue={concert.lokasi} className="w-full p-2 border border-border" required />
        <input name="poster" defaultValue={concert.poster_url || ""} className="w-full p-2 border border-border" />
        <textarea name="deskripsi" defaultValue={concert.deskripsi} className="w-full p-2 border border-border h-32" required />
        <button type="submit" className="w-full btn btn-primary py-2 uppercase tracking-widest text-xs font-bold">Simpan Perubahan</button>
      </form>
    </div>
  );
}
