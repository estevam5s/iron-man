"use client";

import { SpeakerHigh, SpeakerSlash } from "@phosphor-icons/react";
import { useEffect, useRef, useState } from "react";

// Música de fundo, de um arquivo do próprio site. Tenta tocar ao carregar; se o navegador
// segurar o som, começa no primeiro clique, toque ou tecla. Para trocar a música, troque o arquivo.
const ARQUIVO = "/audio/trilha.m4a";
const VOLUME = 0.45;
const GESTOS = ["pointerdown", "pointerup", "touchend", "click", "keydown"] as const;

export function Soundtrack() {
  const audio = useRef<HTMLAudioElement>(null);
  const [tocando, setTocando] = useState(false);

  useEffect(() => {
    const a = audio.current;
    if (!a) return;
    a.volume = VOLUME;
    const soltar = () => GESTOS.forEach((g) => window.removeEventListener(g, tentar, true));
    const tentar = (e?: Event) => {
      // o botão de som cuida de si
      if ((e?.target as Element | null)?.closest?.("[data-som]")) return soltar();
      a.play().then(soltar, () => {});
    };
    GESTOS.forEach((g) => window.addEventListener(g, tentar, true));
    tentar();
    return soltar;
  }, []);

  const alternar = () => {
    const a = audio.current;
    if (!a) return;
    if (a.paused) a.play().catch(() => {});
    else a.pause();
  };

  return (
    <>
      <audio ref={audio} src={ARQUIVO} loop autoPlay preload="auto" onPlay={() => setTocando(true)} onPause={() => setTocando(false)} />
      <button
        type="button"
        data-som
        onClick={alternar}
        aria-label={tocando ? "Mute music" : "Play music"}
        className="fixed bottom-4 right-4 z-40 grid size-11 place-items-center rounded-full border border-white/15 bg-black/70 text-foreground backdrop-blur-md transition-colors hover:bg-white/10"
      >
        {tocando ? <SpeakerHigh size={16} weight="bold" className="text-accent" /> : <SpeakerSlash size={16} weight="bold" />}
      </button>
    </>
  );
}
