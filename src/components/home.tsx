"use client";

import { ArrowRight } from "lucide-react";
import { ClipGrid } from "@/components/clip-grid";
import { Reveal } from "@/components/ui/reveal";
import { GenieLink } from "@/lib/smooth-scroll";
import { useT } from "@/lib/lang";
import { CLIPS } from "@/lib/site";

const texts = {
  da: {
    eyebrow: "Hvem jeg hjælper",
    title: "Video der viser hele stedet",
    more: "Læs mere",
    branches: [
      {
        id: "maeglere",
        name: "Ejendomsmæglere",
        text: "Køberne forstår boligen før fremvisningen: hele huset i ét skud, ind ad døren og ud over taget.",
      },
      {
        id: "hoteller-restauranter",
        name: "Hoteller og restauranter",
        text: "Vis stemningen, ikke bare værelset eller retten. Forbi baren og ud på terrassen.",
      },
      {
        id: "sociale-medier",
        name: "Sociale medier",
        text: "Reels og TikToks der får folk til at stoppe op i et feed fyldt med stillbilleder.",
      },
    ],
    clips: "Udvalgte videoer",
    allClips: "Se alle projekter",
    me: "Jeg er Peter, 17, og har fløjet FPV-droner i 3 år.",
    meLink: "Mød mig",
    meAlt: "Peter Frolov med FPV-briller og sin FPV-drone",
  },
  en: {
    eyebrow: "Who I help",
    title: "Video that shows the whole place",
    more: "Read more",
    branches: [
      {
        id: "maeglere",
        name: "Estate agents",
        text: "Buyers understand the home before the viewing: the whole house in one shot, in through the door and out over the roof.",
      },
      {
        id: "hoteller-restauranter",
        name: "Hotels and restaurants",
        text: "Show the atmosphere, not just the room or the dish. Past the bar and out onto the terrace.",
      },
      {
        id: "sociale-medier",
        name: "Social media",
        text: "Reels and TikToks that make people stop in a feed full of still photos.",
      },
    ],
    clips: "Selected videos",
    allClips: "See all projects",
    me: "I'm Peter, 17, and I've been flying FPV drones for 3 years.",
    meLink: "Meet me",
    meAlt: "Peter Frolov with FPV goggles and his FPV drone",
  },
};

/** Three cards: the kinds of businesses Peter films for, each linking to its part of /til-virksomheder. */
export function Branches() {
  const t = useT(texts);
  return (
    <section className="px-5 pb-16 pt-20 md:px-10 md:pb-24 md:pt-28">
      <div className="mx-auto max-w-[1200px]">
        <Reveal>
          <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-brand">{t.eyebrow}</p>
          <h2 className="font-serif mt-3 text-[clamp(40px,5vw,60px)] leading-[1.02]">{t.title}</h2>
        </Reveal>
        <div className="mt-10 grid grid-cols-1 gap-3 md:mt-12 md:grid-cols-3 md:gap-5">
          {t.branches.map((b, i) => (
            <Reveal key={b.id} delay={i * 0.12} className="h-full">
              <GenieLink
                href={`/til-virksomheder#${b.id}`}
                className="group flex h-full flex-col gap-2 rounded-2xl bg-secondary p-6 transition-colors hover:bg-brand-soft md:gap-3 md:p-8"
              >
                <span className="font-serif hidden text-[40px] leading-none text-brand md:block">0{i + 1}</span>
                <h3 className="text-xl font-semibold tracking-tight">{b.name}</h3>
                <p className="flex-1 text-[15px] leading-relaxed text-muted-foreground md:text-base">{b.text}</p>
                <span className="mt-1 inline-flex items-center gap-1.5 text-[15px] font-medium text-brand">
                  {t.more}
                  <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </GenieLink>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/** The three best clips, and a link to the rest. */
export function FeaturedClips() {
  const t = useT(texts);
  return (
    <section className="px-5 pb-8 md:px-10">
      <div className="mx-auto max-w-[1200px]">
        <Reveal className="mb-10 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
          <h2 className="font-serif text-[clamp(40px,5vw,60px)] leading-[1.02]">{t.clips}</h2>
          <GenieLink href="/projekter" className="group inline-flex items-center gap-1.5 font-medium text-brand">
            {t.allClips}
            <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
          </GenieLink>
        </Reveal>
        <ClipGrid clips={CLIPS.slice(0, 3)} swipe />
      </div>
    </section>
  );
}

/** One line about Peter with his photo, under the contact panel (Peter's wish). */
export function AboutStrip() {
  const t = useT(texts);
  return (
    <section className="px-5 pb-20 md:px-10 md:pb-28">
      <Reveal className="mx-auto max-w-[1200px]">
        <GenieLink
          href="/om-mig"
          className="group grid grid-cols-[88px_1fr] items-center gap-5 rounded-3xl bg-secondary p-4 transition-colors hover:bg-brand-soft md:grid-cols-[180px_1fr] md:gap-10 md:p-8"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/peter-med-drone.jpg"
            alt={t.meAlt}
            loading="lazy"
            decoding="async"
            className="aspect-square w-full rounded-2xl object-cover object-[50%_25%]"
          />
          <div>
            <p className="font-serif text-[clamp(22px,3vw,38px)] leading-[1.15]">{t.me}</p>
            <span className="mt-2 inline-flex items-center gap-1.5 text-[15px] font-medium text-brand md:mt-3">
              {t.meLink}
              <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
            </span>
          </div>
        </GenieLink>
      </Reveal>
    </section>
  );
}
