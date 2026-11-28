"use client";

import { ClipGrid } from "@/components/clip-grid";
import { Reveal } from "@/components/ui/reveal";
import { useT } from "@/lib/lang";
import { CLIPS } from "@/lib/site";

const texts = {
  da: {
    eyebrow: "Egne projekter",
    title: "FPV-dronevideoer",
    lead: "Alt herunder er filmet, fløjet og klippet af mig. Hold musen over en video for at se den køre, og tryk for at se den i stor størrelse.",
  },
  en: {
    eyebrow: "Own projects",
    title: "FPV drone videos",
    lead: "Everything below is filmed, flown and edited by me. Hover a video to see it play, and tap to watch it big.",
  },
};

/** All of Peter's videos, each with a line on what the shot shows. Client work gets its own
    row at the top once it exists. */
export function Projects() {
  const t = useT(texts);
  return (
    <section className="px-5 pb-8 pt-32 md:px-10 md:pt-44">
      <div className="mx-auto max-w-[1200px]">
        <Reveal className="mb-12 md:mb-16">
          <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-brand">{t.eyebrow}</p>
          <h1 className="font-serif mt-3 text-[clamp(52px,7vw,92px)] leading-[0.98]">{t.title}</h1>
          <p className="mt-5 max-w-[58ch] text-lg text-muted-foreground">{t.lead}</p>
        </Reveal>
        <ClipGrid clips={CLIPS} showText />
      </div>
    </section>
  );
}
