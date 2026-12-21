"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Lock, LogIn } from "lucide-react";
import { ProductImage } from "@/components/icons";

export function AdminLogin({
  logoUrl,
  defaultPasswordHint,
}: {
  logoUrl: string;
  defaultPasswordHint: boolean;
}) {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || "Não foi possível entrar.");
        return;
      }
      router.push("/admin");
      router.refresh();
    } catch {
      setError("Erro de conexão. Tente novamente.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-[#2b1711] via-[#4b1b22] to-[#2b1711] p-4">
      <div className="w-full max-w-md overflow-hidden rounded-3xl border border-sepia/30 bg-cream shadow-2xl">
        <div className="bg-wine-dark px-8 py-8 text-center text-cream">
          <div className="mx-auto h-24 w-24 overflow-hidden rounded-full border-4 border-[#e9c79a] shadow-lg">
            <ProductImage src={logoUrl} alt="Adega do Teu Pai" className="h-full w-full object-cover" />
          </div>
          <h1 className="mt-4 font-display text-2xl font-semibold">Área do Administrador</h1>
          <p className="mt-1 text-xs text-cream/70">
            Gerencie produtos, preços, fotos e informações da adega
          </p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-5 p-8">
          <div>
            <label className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-muted">
              <Lock className="h-3.5 w-3.5" />
              Senha do painel
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Digite sua senha"
              autoFocus
              required
              className="mt-2 w-full rounded-xl border border-line bg-white px-4 py-3 text-sm outline-none focus:border-wine"
            />
          </div>
          {error && (
            <p className="rounded-xl bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
              {error}
            </p>
          )}
          {defaultPasswordHint && (
            <p className="rounded-xl bg-sand px-3 py-2 text-[11px] leading-relaxed text-[#7a4a24]">
              Senha inicial padrão: <strong>adegadoteupai</strong>. Você poderá
              alterá-la na aba <strong>Senha</strong> após entrar.
            </p>
          )}
          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-wine px-4 py-3.5 text-xs font-bold uppercase tracking-wider text-cream transition hover:bg-wine-dark disabled:opacity-60"
          >
            <LogIn className="h-4 w-4" />
            {loading ? "Entrando..." : "Entrar no painel"}
          </button>
          <Link
            href="/"
            className="flex items-center justify-center gap-1.5 text-xs font-semibold text-muted hover:text-wine"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Voltar para a loja
          </Link>
        </form>
      </div>
    </div>
  );
}
