import LoginForm from "@/components/LoginForm";
import Link from "next/link";

export default function LoginPage() {
  return (
    <div className="container mx-auto px-4 py-16 flex justify-center">
      <div className="w-full md:w-96">
        <h1 className="text-2xl font-bold mb-6 uppercase tracking-tighter">Masuk</h1>
        <LoginForm />
        <p className="mt-4 text-xs text-muted-foreground text-center">
          Belum punya akun? <Link href="/register" className="underline font-bold text-black">Daftar di sini</Link>
        </p>
      </div>
    </div>
  );
}
