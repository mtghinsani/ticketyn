import RegisterForm from "@/components/RegisterForm";
import Link from "next/link";

export default function RegisterPage() {
  return (
    <div className="container mx-auto px-4 py-16 flex justify-center">
      <div className="w-full md:w-96">
        <h1 className="text-2xl font-bold mb-6 uppercase tracking-tighter">Daftar Akun Baru</h1>
        <RegisterForm />
        <p className="mt-4 text-xs text-muted-foreground text-center">
          Sudah punya akun? <Link href="/login" className="underline font-bold text-black">Masuk di sini</Link>
        </p>
      </div>
    </div>
  );
}
