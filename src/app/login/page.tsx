"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LogIn } from "lucide-react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });

    if (res.ok) {
      const user = await res.json();
      if (user.role === 'admin') {
        router.push("/admin");
      } else {
        router.push("/");
      }
      router.refresh();
    } else {
      setError("Akun tidak ditemukan atau kredensial salah.");
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="border border-black p-8 bg-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
          <div className="flex justify-center mb-8">
            <div className="w-12 h-12 bg-accent flex items-center justify-center">
              <LogIn className="text-white w-6 h-6" />
            </div>
          </div>
          
          <h1 className="text-2xl font-bold uppercase tracking-tighter text-center mb-2">Masuk ke Ticketyn</h1>
          <p className="text-xs text-muted-foreground uppercase tracking-widest text-center mb-8">Gunakan akun demo untuk pengujian</p>

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest">Email Address</label>
              <input 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nadia@ticketyn.id"
                className="w-full px-4 py-3 border border-border focus:border-black outline-none transition-colors"
              />
            </div>
            {error && <p className="text-xs text-accent font-bold uppercase">{error}</p>}
            <button type="submit" className="btn btn-primary w-full h-12 uppercase tracking-[0.2em] font-black text-xs">
              Masuk Sekarang
            </button>
          </form>

          <div className="mt-10 pt-6 border-t border-border">
            <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-4 text-center">Akun Demo (Siap Pakai)</p>
            <div className="grid grid-cols-2 gap-4">
              <button 
                onClick={() => setEmail("nadia@ticketyn.id")}
                className="text-left p-3 border border-border hover:border-black transition-colors"
              >
                <p className="text-[10px] font-black uppercase text-accent mb-1">Pembeli</p>
                <p className="text-xs font-mono">nadia@ticketyn.id</p>
              </button>
              <button 
                onClick={() => setEmail("raka.admin@ticketyn.id")}
                className="text-left p-3 border border-border hover:border-black transition-colors"
              >
                <p className="text-[10px] font-black uppercase text-accent mb-1">Admin</p>
                <p className="text-xs font-mono">raka.admin@ticketyn.id</p>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
