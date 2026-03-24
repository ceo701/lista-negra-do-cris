"use client";

import { useState } from "react";
import { PlusCircle, Loader2, CheckCircle, AlertCircle } from "lucide-react";
import type { Item } from "@/lib/supabase";

interface Props {
  onItemAdded: (item: Item) => void;
}

export default function AddItemForm({ onItemAdded }: Props) {
  const [texto, setTexto] = useState("");
  const [autor, setAutor] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const maxLen = 280;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!texto.trim() || loading) return;

    setLoading(true);
    setStatus("idle");

    try {
      const res = await fetch("/api/items", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ texto, adicionado_por: autor || null }),
      });

      const data = await res.json();

      if (!res.ok) {
        setErrorMsg(data.error || "Erro ao adicionar.");
        setStatus("error");
      } else {
        onItemAdded(data as Item);
        setTexto("");
        setAutor("");
        setStatus("success");
        setTimeout(() => setStatus("idle"), 3000);
      }
    } catch {
      setErrorMsg("Erro de conexão. Tente novamente.");
      setStatus("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-2xl">
      <div className="flex items-center gap-3 mb-5">
        <div className="w-1 h-8 bg-red-600 rounded-full" />
        <h2 className="font-display text-xl font-bold uppercase tracking-widest text-white">
          Adicionar à Lista
        </h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Main text */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <label className="text-xs text-zinc-400 uppercase tracking-widest font-mono">
              O que o Cris odeia?
            </label>
            <span
              className={`text-xs font-mono ${
                texto.length > maxLen * 0.9
                  ? "text-red-500"
                  : "text-zinc-600"
              }`}
            >
              {texto.length}/{maxLen}
            </span>
          </div>
          <textarea
            value={texto}
            onChange={(e) => setTexto(e.target.value.slice(0, maxLen))}
            placeholder="Ex: Fila de banco, música pop, segunda-feira..."
            rows={3}
            className="w-full bg-zinc-800 border border-zinc-700 focus:border-red-600 rounded-xl px-4 py-3 text-white placeholder-zinc-600 text-sm resize-none outline-none transition-colors"
            disabled={loading}
          />
        </div>

        {/* Author */}
        <div>
          <label className="text-xs text-zinc-400 uppercase tracking-widest font-mono block mb-2">
            Seu nome{" "}
            <span className="text-zinc-600 normal-case tracking-normal">
              (opcional)
            </span>
          </label>
          <input
            type="text"
            value={autor}
            onChange={(e) => setAutor(e.target.value.slice(0, 50))}
            placeholder="Quem descobriu esse ódio?"
            className="w-full bg-zinc-800 border border-zinc-700 focus:border-red-600 rounded-xl px-4 py-3 text-white placeholder-zinc-600 text-sm outline-none transition-colors"
            disabled={loading}
          />
        </div>

        {/* Error */}
        {status === "error" && (
          <div className="flex items-center gap-2 text-red-400 text-sm bg-red-950/30 rounded-lg px-4 py-3 border border-red-900/50">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Submit */}
        <button
          type="submit"
          disabled={loading || !texto.trim()}
          className="w-full bg-red-700 hover:bg-red-600 disabled:bg-zinc-800 disabled:text-zinc-600 text-white font-display font-bold uppercase tracking-widest py-3 px-6 rounded-xl transition-all flex items-center justify-center gap-2 text-sm"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Adicionando...
            </>
          ) : status === "success" ? (
            <>
              <CheckCircle className="w-4 h-4" />
              Adicionado com sucesso!
            </>
          ) : (
            <>
              <PlusCircle className="w-4 h-4" />
              Adicionar à Lista Negra
            </>
          )}
        </button>
      </form>
    </div>
  );
}
