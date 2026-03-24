"use client";

import { useState, useRef, useEffect } from "react";
import { Play, Pause, Volume2, VolumeX, Music } from "lucide-react";

export default function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.4);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [songName] = useState("Tira o Ódio do Coração, Cris");

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = volume;
    audio.loop = true;

    // Try autoplay immediately
    audio.play().then(() => {
      setIsPlaying(true);
      setHasInteracted(true);
    }).catch(() => {
      // Browser blocked autoplay — play on first user interaction
      const startOnInteraction = () => {
        audio.play().then(() => {
          setIsPlaying(true);
          setHasInteracted(true);
        }).catch(() => {});
        document.removeEventListener("touchstart", startOnInteraction);
        document.removeEventListener("click", startOnInteraction);
        document.removeEventListener("keydown", startOnInteraction);
        document.removeEventListener("scroll", startOnInteraction);
      };
      document.addEventListener("touchstart", startOnInteraction, { once: true });
      document.addEventListener("click", startOnInteraction, { once: true });
      document.addEventListener("keydown", startOnInteraction, { once: true });
      document.addEventListener("scroll", startOnInteraction, { once: true });
    });
  }, []);

  const togglePlay = () => {
    if (!audioRef.current) return;
    setHasInteracted(true);
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().catch(() => {});
      setIsPlaying(true);
    }
  };

  const toggleMute = () => {
    if (!audioRef.current) return;
    audioRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const handleVolume = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    if (audioRef.current) {
      audioRef.current.volume = val;
    }
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-zinc-900/95 backdrop-blur-sm border-t border-zinc-800" style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>
      <audio ref={audioRef} src="/music.mp3" preload="metadata" />
      <div className="max-w-4xl mx-auto px-4 py-3 flex items-center gap-4">
        {/* Icon */}
        <div className="flex-shrink-0">
          <div
            className={`w-8 h-8 rounded-full bg-red-700 flex items-center justify-center ${
              isPlaying ? "animate-spin" : ""
            }`}
            style={{ animationDuration: "3s" }}
          >
            <Music className="w-4 h-4 text-white" />
          </div>
        </div>

        {/* Song info */}
        <div className="flex-1 min-w-0">
          <p className="text-xs text-zinc-500 uppercase tracking-widest font-mono">
            Tocando agora
          </p>
          <p className="text-sm font-medium text-white truncate font-display">
            {songName}
          </p>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-3">
          {/* Mute */}
          <button
            onClick={toggleMute}
            className="text-zinc-400 hover:text-white transition-colors"
            aria-label={isMuted ? "Desmutar" : "Mutar"}
          >
            {isMuted ? (
              <VolumeX className="w-4 h-4" />
            ) : (
              <Volume2 className="w-4 h-4" />
            )}
          </button>

          {/* Volume slider */}
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={volume}
            onChange={handleVolume}
            className="w-16 h-1 accent-red-600 cursor-pointer hidden sm:block"
          />

          {/* Play/Pause */}
          <button
            onClick={togglePlay}
            className="w-10 h-10 rounded-full bg-red-700 hover:bg-red-600 flex items-center justify-center transition-all glow-red"
            aria-label={isPlaying ? "Pausar" : "Tocar"}
          >
            {isPlaying ? (
              <Pause className="w-4 h-4 text-white" />
            ) : (
              <Play className="w-4 h-4 text-white ml-0.5" />
            )}
          </button>
        </div>

        {/* Hint for first time */}
        {!hasInteracted && (
          <div className="hidden md:flex items-center gap-1 text-zinc-500 text-xs">
            <span>▶ Clique para tocar a trilha sonora do Cris</span>
          </div>
        )}
      </div>
    </div>
  );
}
