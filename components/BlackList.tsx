"use client";

import { useState } from "react";
import type { Item } from "@/lib/supabase";
import { ThumbsUp, Clock, User, Flame } from "lucide-react";

interface Props {
  initialItems: Item[];
}

export default function BlackList({ initialItems }: Props) {
  const [items, setItems] = useState<Item[]>(initialItems);
  const [votedIds, setVotedIds] = useState<Set<string>>(new Set());
  const [loadingVote, setLoadingVote] = useState<string | null>(null);

  const handleVote = async (id: string) => {
    if (votedIds.has(id) || loadingVote) return;

    setLoadingVote(id);
    try {
      const res = await fetch("/api/vote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });

      if (res.ok) {
        const updated = await res.json();
        setItems((prev) =>
          prev.map((item) => (item.id === id ? updated : item))
        );
        setVotedIds((prev) => new Set([...prev, id]));
      }
    } finally {
      setLoadingVote(null);
    }
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const sortedItems = [...items].sort((a, b) => b.likes - a.likes ||
    new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  );

  if (items.length === 0) {
    return (
      <div className="text-center py-16 text-zinc-600">
        <p className="font-display text-xl uppercase tracking-widest">
          A lista ainda está vazia...
        </p>
        <p className="text-sm mt-2">Adicione o primeiro ódio do Cris!</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {sortedItems.map((item, index) => {
        const isTopItem = index === 0 && item.likes > 0;
        const hasVoted = votedIds.has(item.id);
        const isLoading = loadingVote === item.id;

        return (
          <div
            key={item.id}
            className={`group relative bg-zinc-900 border rounded-xl p-4 transition-all hover:border-zinc-600 item-entry ${
              isTopItem
                ? "border-red-800/60 bg-gradient-to-r from-red-950/20 to-zinc-900"
                : "border-zinc-800"
            }`}
            style={{ animationDelay: `${Math.min(index * 50, 500)}ms` }}
          >
            {/* Top badge */}
            {isTopItem && (
              <div className="absolute -top-2 left-4">
                <span className="flex items-center gap-1 bg-red-700 text-white text-xs font-display font-bold uppercase tracking-widest px-2 py-0.5 rounded-full">
                  <Flame className="w-3 h-3" />
                  Mais odiado
                </span>
              </div>
            )}

            <div className="flex items-start gap-4">
              {/* Number */}
              <span className="flex-shrink-0 w-8 h-8 rounded-lg bg-zinc-800 flex items-center justify-center text-xs font-mono text-zinc-500 counter-style">
                {String(index + 1).padStart(2, "0")}
              </span>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <p className="text-white text-sm leading-relaxed font-medium">
                  {item.texto}
                </p>
                <div className="flex flex-wrap items-center gap-3 mt-2">
                  {item.adicionado_por && (
                    <span className="flex items-center gap-1 text-xs text-zinc-500">
                      <User className="w-3 h-3" />
                      {item.adicionado_por}
                    </span>
                  )}
                  <span className="flex items-center gap-1 text-xs text-zinc-600">
                    <Clock className="w-3 h-3" />
                    {formatDate(item.created_at)}
                  </span>
                </div>
              </div>

              {/* Vote button */}
              <button
                onClick={() => handleVote(item.id)}
                disabled={hasVoted || isLoading}
                className={`flex-shrink-0 flex flex-col items-center gap-1 rounded-lg px-3 py-2 transition-all ${
                  hasVoted
                    ? "bg-red-950/50 text-red-500 cursor-default"
                    : "bg-zinc-800 text-zinc-400 hover:bg-red-950/50 hover:text-red-400 active:scale-95"
                } ${isLoading ? "opacity-50" : ""}`}
                title={hasVoted ? "Já votou!" : "Confirmar que o Cris odeia isso"}
              >
                <ThumbsUp
                  className={`w-4 h-4 ${isLoading ? "animate-pulse" : ""}`}
                />
                <span className="text-xs font-bold font-mono counter-style">
                  {item.likes}
                </span>
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// Expose method to add item from parent
export function useAddItemToList(
  setItems: React.Dispatch<React.SetStateAction<Item[]>>
) {
  return (item: Item) => {
    setItems((prev) => [item, ...prev]);
  };
}
