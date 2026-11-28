"use client";

import { useRef, useState } from "react";
import { ClipViewer, type ClipSelection, type FolderFile } from "@/components/clip-viewer";
import { Reveal } from "@/components/ui/reveal";
import { useLang } from "@/lib/lang";
import type { Clip } from "@/lib/site";

const label = { da: "Afspil", en: "Play" };

/** One video tile: the still, and the muted clip that plays while the mouse is over it. */
function Tile({ clip, onOpen, showText }: { clip: Clip; onOpen: (el: HTMLElement) => void; showText: boolean }) {
  const { lang } = useLang();
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  const start = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !video.current) return;
    video.current.play().then(() => setPlaying(true)).catch(() => {});
  };
  const stop = () => {
    if (!video.current) return;
    video.current.pause();
    setPlaying(false);
  };

  return (
    <button
      type="button"
      onClick={(e) => onOpen(e.currentTarget)}
      onPointerEnter={start}
      onPointerLeave={stop}
      className="group block w-full text-left"
      aria-label={`${label[lang]}: ${clip.title[lang]}`}
    >
      <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-neutral-200">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={clip.poster}
          alt={clip.title[lang]}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
        />
        <video
          ref={video}
          src={clip.preview}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${playing ? "opacity-100" : "opacity-0"}`}
        />
        <span className="absolute bottom-4 left-4 grid h-11 w-11 place-items-center rounded-full bg-white/90 shadow-sm transition-transform duration-300 group-hover:scale-110">
          <span className="ml-1 h-0 w-0 border-y-[8px] border-l-[13px] border-y-transparent border-l-neutral-900" />
        </span>
      </div>
      <h3 className="mt-4 text-lg font-semibold tracking-tight">{clip.title[lang]}</h3>
      <p className="text-[15px] text-muted-foreground">{clip.meta[lang]}</p>
      {showText ? <p className="mt-2 max-w-[44ch] text-[15px] leading-relaxed text-neutral-700">{clip.text[lang]}</p> : null}
    </button>
  );
}

/** Videos in a grid; a tap opens the big player, where you can flip through them all. */
export function ClipGrid({ clips, showText = false, swipe = false }: { clips: Clip[]; showText?: boolean; swipe?: boolean }) {
  const { lang } = useLang();
  const [selection, setSelection] = useState<ClipSelection | null>(null);
  const files: FolderFile[] = clips.map((c) => ({
    name: c.title[lang],
    meta: c.meta[lang],
    image: c.poster,
    video: c.video,
    videoMobile: c.preview,
    aspect: c.aspect,
  }));

  return (
    <>
      {/* with `swipe`, phones get one row to swipe through instead of a tall stack */}
      <div
        className={
          swipe
            ? "-mx-5 flex snap-x snap-mandatory scroll-pl-5 gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-x-5 sm:gap-y-10 sm:overflow-visible sm:px-0 lg:grid-cols-3"
            : "grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3"
        }
      >
        {clips.map((clip, i) => (
          <Reveal key={clip.slug} delay={(i % 3) * 0.12} className={swipe ? "w-[78%] shrink-0 snap-start sm:w-auto" : undefined}>
            <Tile
              clip={clip}
              showText={showText}
              onOpen={(origin) => setSelection({ files, index: i, folder: lang === "da" ? "Projekter" : "Projects", origin })}
            />
          </Reveal>
        ))}
      </div>
      <ClipViewer selection={selection} onClose={() => setSelection(null)} />
    </>
  );
}
