"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import BlackList from "./BlackList";
import AddItemForm from "./AddItemForm";
import ShareButton from "./ShareButton";
import MusicPlayer from "./MusicPlayer";
import type { Item } from "@/lib/supabase";
import { Skull, ChevronDown } from "lucide-react";

const PHOTOS = [
  { src: "/cris.jpg", caption: "O mood padrão" },
  { src: "/cris-2.jpg", caption: "Quando alguém fala 'bom dia'" },
  { src: "/cris-3.jpg", caption: "Recebendo notícia boa" },
  { src: "/cris-4.jpg", caption: "Indo trabalhar feliz" },
  { src: "/cris-5.jpg", caption: "Em cerimônia oficial de reclamação" },
];

interface Props {
  initialItems: Item[];
}

export default function MainContent({ initialItems }: Props) {
  const [items, setItems] = useState<Item[]>(initialItems);
  const [photoIndex, setPhotoIndex] = useState(0);

  // Rotate photo every 4 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setPhotoIndex((prev) => (prev + 1) % PHOTOS.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const handleItemAdded = (item: Item) => {
    setItems((prev) => [item, ...prev]);
  };

  return (
    <>
      {/* Noise overlay */}
      <div className="noise-overlay" />

      {/* Red glow top */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-red-900/20 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 min-h-screen" style={{ paddingBottom: 'calc(6rem + env(safe-area-inset-bottom))' }}>
        {/* ===================== HERO ===================== */}
        <header className="relative overflow-hidden">
          {/* Background pattern */}
          <div
            className="absolute inset-0 opacity-5"
            style={{
              backgroundImage: `repeating-linear-gradient(45deg, #dc2626 0, #dc2626 1px, transparent 0, transparent 50%)`,
              backgroundSize: "30px 30px",
            }}
          />

          <div className="relative max-w-4xl mx-auto px-4 pt-16 pb-12 text-center">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 bg-red-950/50 border border-red-900/50 rounded-full px-4 py-1.5 mb-6">
              <Skull className="w-3.5 h-3.5 text-red-500" />
              <span className="text-red-400 text-xs font-mono uppercase tracking-widest">
                Documento Oficial
              </span>
              <Skull className="w-3.5 h-3.5 text-red-500" />
            </div>

            {/* Main title */}
            <h1 className="font-display font-black uppercase text-white leading-none tracking-tight flicker">
              <span className="block text-5xl sm:text-7xl md:text-8xl glow-red-text">
                Lista Negra
              </span>
              <span className="block text-3xl sm:text-5xl md:text-6xl text-red-600 mt-2">
                do Cris
              </span>
            </h1>

            <p className="mt-6 text-zinc-400 text-sm sm:text-base max-w-lg mx-auto font-body leading-relaxed">
              O compilado <em>mais completo</em> de tudo que o Cris odeia,
              detesta, não aguenta e não suporta. Colaborativo e em constante
              expansão.
            </p>

            {/* Photo carousel of Cris */}
            <div className="mt-10 flex flex-col items-center gap-3">
              <div className="relative">
                {/* Outer glow ring */}
                <div className="absolute -inset-3 rounded-full bg-red-700/20 blur-xl" />
                {/* Border */}
                <div className="relative w-36 h-36 sm:w-44 sm:h-44 rounded-full border-4 border-red-700 overflow-hidden bg-zinc-800 shadow-2xl glow-red">
                  {PHOTOS.map((photo, i) => (
                    <Image
                      key={photo.src}
                      src={photo.src}
                      alt="O Cris"
                      fill
                      className={`object-cover object-top transition-opacity duration-700 ${
                        i === photoIndex ? "opacity-100" : "opacity-0"
                      }`}
                      style={{ position: "absolute" }}
                    />
                  ))}
                </div>
                {/* Stamp overlay */}
                <div className="absolute -bottom-2 -right-2 bg-red-700 text-white text-xs font-display font-bold uppercase tracking-widest px-3 py-1 rounded-lg rotate-6 shadow-lg">
                  Ranzinza
                </div>
              </div>

              {/* Caption */}
              <p className="text-zinc-500 text-xs font-mono italic h-4 transition-all duration-300">
                {PHOTOS[photoIndex].caption}
              </p>

              {/* Dots */}
              <div className="flex gap-1.5">
                {PHOTOS.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setPhotoIndex(i)}
                    className={`rounded-full transition-all ${
                      i === photoIndex
                        ? "w-4 h-1.5 bg-red-600"
                        : "w-1.5 h-1.5 bg-zinc-700 hover:bg-zinc-500"
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Counter */}
            <div className="mt-10 inline-flex items-center gap-3 bg-zinc-900 border border-zinc-800 rounded-2xl px-6 py-4">
              <span className="font-display font-black text-4xl text-red-600 counter-style">
                {items.length}
              </span>
              <div className="text-left">
                <p className="text-white font-display font-bold uppercase tracking-widest text-sm leading-tight">
                  Coisas que o
                </p>
                <p className="text-zinc-400 font-display uppercase tracking-widest text-sm leading-tight">
                  Cris odeia
                </p>
              </div>
            </div>

            {/* Scroll hint */}
            <div className="mt-8 flex justify-center">
              <button
                onClick={() =>
                  document
                    .getElementById("lista")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="text-zinc-600 hover:text-zinc-400 transition-colors flex flex-col items-center gap-1"
              >
                <span className="text-xs font-mono uppercase tracking-widest">
                  Ver a lista
                </span>
                <ChevronDown className="w-4 h-4 animate-bounce" />
              </button>
            </div>
          </div>
        </header>

        {/* ===================== MAIN ===================== */}
        <main
          id="lista"
          className="max-w-4xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-3 gap-8"
        >
          {/* List - takes 2/3 */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display font-bold text-xl uppercase tracking-widest text-white flex items-center gap-2">
                <span className="w-1 h-6 bg-red-600 rounded-full inline-block" />
                Os Ódios
              </h2>
              <span className="text-xs font-mono text-zinc-600 uppercase tracking-widest">
                {items.length} itens
              </span>
            </div>
            <BlackList initialItems={items} />
          </div>

          {/* Sidebar - takes 1/3 */}
          <div className="space-y-6">
            <AddItemForm onItemAdded={handleItemAdded} />

            {/* Divider */}
            <div className="border-t border-zinc-800" />

            {/* Share section */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-1 h-6 bg-green-600 rounded-full" />
                <h2 className="font-display text-sm font-bold uppercase tracking-widest text-white">
                  Compartilhar
                </h2>
              </div>
              <p className="text-zinc-500 text-xs mb-4">
                Manda pro grupo — quanto mais pessoas, mais ódios descobertos!
              </p>
              <ShareButton itemCount={items.length} />
            </div>

            {/* Divider */}
            <div className="border-t border-zinc-800" />

            {/* Fun stat */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 text-center">
              <p className="text-zinc-500 text-xs uppercase tracking-widest font-mono mb-2">
                Cris mood atual
              </p>
              <div className="text-4xl mb-2">
                {items.length < 5
                  ? "😤"
                  : items.length < 15
                  ? "😠"
                  : items.length < 30
                  ? "🤬"
                  : "💀"}
              </div>
              <p className="text-xs text-zinc-600 font-mono">
                {items.length < 5
                  ? "Só um pouquinho chateado"
                  : items.length < 15
                  ? "Visivelmente irritado"
                  : items.length < 30
                  ? "Nível: vulcão prestes a explodir"
                  : "Além do limite humano"}
              </p>
            </div>
          </div>
        </main>

        {/* ===================== FOOTER ===================== */}
        <footer className="max-w-4xl mx-auto px-4 pb-8 text-center">
          <div className="border-t border-zinc-800 pt-8">
            <p className="text-zinc-700 text-xs font-mono">
              Feito com ❤️ (e um pouco de maldade) pelos amigos do Cris
            </p>
          </div>
        </footer>
      </div>

      {/* Music Player */}
      <MusicPlayer />
    </>
  );
}
