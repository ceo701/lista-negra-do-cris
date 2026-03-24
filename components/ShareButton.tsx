"use client";

import { useState } from "react";
import { MessageCircle, Share2, Check, Link } from "lucide-react";

interface Props {
  itemCount: number;
}

export default function ShareButton({ itemCount }: Props) {
  const [copied, setCopied] = useState(false);

  const shareText = `🖤 *Lista Negra do Cris* 🖤\n\nJá são *${itemCount} coisas* que o Cris odeia — e a lista só cresce! 😂\n\nVeja tudo e adicione mais itens:`;

  const handleWhatsApp = () => {
    const url = typeof window !== "undefined" ? window.location.href : "";
    const fullText = encodeURIComponent(`${shareText}\n${url}`);
    window.open(`https://wa.me/?text=${fullText}`, "_blank");
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // fallback
    }
  };

  return (
    <div className="flex flex-col sm:flex-row gap-3">
      {/* WhatsApp */}
      <button
        onClick={handleWhatsApp}
        className="flex-1 flex items-center justify-center gap-2 bg-green-700 hover:bg-green-600 text-white font-display font-bold uppercase tracking-widest py-3 px-5 rounded-xl transition-all text-sm"
      >
        <MessageCircle className="w-4 h-4" />
        Compartilhar no WhatsApp
      </button>

      {/* Copy link */}
      <button
        onClick={handleCopyLink}
        className="flex items-center justify-center gap-2 bg-zinc-800 hover:bg-zinc-700 text-white font-display font-bold uppercase tracking-widest py-3 px-5 rounded-xl transition-all text-sm sm:w-auto"
      >
        {copied ? (
          <>
            <Check className="w-4 h-4 text-green-400" />
            <span className="text-green-400">Copiado!</span>
          </>
        ) : (
          <>
            <Link className="w-4 h-4" />
            Copiar link
          </>
        )}
      </button>
    </div>
  );
}
