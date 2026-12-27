import { prisma } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";
import { redirect } from "next/navigation";
import CheckoutForm from "@/components/CheckoutForm";

export default async function CheckoutPage({
  searchParams,
}: {
  searchParams: Promise<{ category_id?: string }>;
}) {
  const user = await getSessionUser();
  if (!user) redirect("/login");

  const { category_id } = await searchParams;
  if (!category_id) redirect("/");

  const category = await prisma.ticketCategory.findUnique({
    where: { category_id },
    include: { concert: true },
  });

  if (!category || category.kuota <= 0) redirect("/");

  return (
    <div className="container mx-auto px-4 py-16 max-w-2xl">
      <h1 className="text-2xl font-bold mb-8 uppercase tracking-tighter">Checkout Tiket</h1>
      <div className="border border-border p-6 bg-white">
        <h2 className="font-bold text-lg mb-2">{category.concert.nama_konser}</h2>
        <p className="text-sm text-muted-foreground mb-6">{category.nama_kategori} - Rp {category.harga.toLocaleString("id-ID")}</p>
        <CheckoutForm category={category} user={user} />
      </div>
    </div>
  );
}
