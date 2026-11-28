"use client";

import { ArrowRight } from "lucide-react";
import { DlogWipe } from "@/components/ui/dlog-wipe";
import { Reveal } from "@/components/ui/reveal";
import { GenieLink } from "@/lib/smooth-scroll";
import { useT, type Lang } from "@/lib/lang";

const tools = [
  { name: "DaVinci Resolve", logo: "/images/tools/davinci-resolve.png", note: { da: "Klip og farver", en: "Editing and colour" } },
  { name: "Gyroflow", logo: "/images/tools/gyroflow.png", note: { da: "Stabilisering", en: "Stabilisation" } },
  { name: "Betaflight", logo: "/images/tools/betaflight.png", note: { da: "Opsætning af dronen", en: "Setting up the drone" } },
  { name: "DJI", logo: "/images/tools/dji.png", note: { da: "4K-kamera", en: "4K camera" } },
];

const texts = {
  da: {
    raw: "Råt D-log",
    graded: "Graderet",
    caption: "Fra råt optag til færdig video.",
    eyebrow: "Om mig",
    title: "Peter Frolov, FPV-pilot",
    body: [
      "Jeg er 17 år og har fløjet FPV-droner i 3 år. Før det fløj jeg med fjernstyrede fly i mange år, men da jeg prøvede FPV, var jeg solgt på stedet.",
      "Det er det tætteste, man kommer på at være en fugl med en topfart på 200 km/t. Den følelse prøver jeg at få med i hver video, og bagefter sidder jeg selv med klip og farver, til det ser rigtigt ud.",
    ],
    work: "Jeg laver video til virksomheder, der vil vise deres sted frem.",
    workLink: "Se hvad jeg kan gøre for jer",
    alt: "Peter Frolov med FPV-briller på",
    gearTitle: "Udstyr og værktøj",
    gear: ["Cinewhoop til indendørs", "5\" FPV-drone til udendørs", "FPV-briller"],
    lang: "da" as Lang,
    journey: "Min rejse",
    timeline: [
      { year: "2019", image: "/images/tidslinje/2019-fjernstyret-svaevefly.jpg", focus: "35% 50%", alt: "Peter som barn med et fjernstyret svævefly på en græsmark", text: "Begyndte at flyve med fjernstyrede fly. Det startede med et svævefly ude på marken." },
      { year: "2023", image: "/images/peter-med-drone.jpg", focus: "50% 30%", alt: "Peter med FPV-briller på hovedet og sin FPV-drone", text: "Min første FPV-drone. Brillerne på, og pludselig sad jeg selv oppe i luften." },
      { year: "2026", image: "/projekter/pande-ram.jpg", focus: "50% 50%", alt: "Stillbillede fra FPV-videoen Panoram", text: "Frolov FPV: video til virksomheder, så de bliver set." },
    ],
  },
  en: {
    raw: "Raw D-log",
    graded: "Graded",
    caption: "From raw footage to finished video.",
    eyebrow: "About me",
    title: "Peter Frolov, FPV pilot",
    body: [
      "I'm 17 and I've been flying FPV drones for 3 years. Before that I flew remote-controlled planes for years, but when I tried FPV, I was sold on the spot.",
      "It's the closest you get to being a bird with a top speed of 200 km/h. I try to bring that feeling into every video, and afterwards I do the editing and colour myself until it looks right.",
    ],
    work: "I make videos for businesses that want to show off their place.",
    workLink: "See what I can do for you",
    alt: "Peter Frolov wearing FPV goggles",
    gearTitle: "Gear and tools",
    gear: ["Cinewhoop for indoors", "5\" FPV drone for outdoors", "FPV goggles"],
    lang: "en" as Lang,
    journey: "My journey",
    timeline: [
      { year: "2019", image: "/images/tidslinje/2019-fjernstyret-svaevefly.jpg", focus: "35% 50%", alt: "Peter as a kid with a remote-controlled glider in a grass field", text: "Started flying remote-controlled planes. It began with a glider out in a field." },
      { year: "2023", image: "/images/peter-med-drone.jpg", focus: "50% 30%", alt: "Peter with FPV goggles on his head and his FPV drone", text: "My first FPV drone. Goggles on, and suddenly I was up in the air myself." },
      { year: "2026", image: "/projekter/pande-ram.jpg", focus: "50% 50%", alt: "Still from the FPV video Panoram", text: "Frolov FPV: video for businesses, so they get seen." },
    ],
  },
};

const H2 = "font-serif text-[clamp(40px,5vw,60px)] leading-[1.02]";

/** Who Peter is: the D-log to graded clip, his story, his gear and tools, and his journey. */
export function About() {
  const t = useT(texts);
  return (
    <>
      <section className="px-5 pb-12 pt-28 md:px-10 md:pt-36">
        <Reveal className="mx-auto max-w-[1200px]">
          {/* placeholder until Peter has filmed his own raw + graded pair */}
          <DlogWipe
            raw="/clips/pande-ram-720.mp4"
            graded="/clips/pande-ram-720.mp4"
            poster="/projekter/pande-ram.jpg"
            placeholder
            labels={{ raw: t.raw, graded: t.graded }}
          />
          <p className="mt-3 text-[15px] text-muted-foreground">{t.caption}</p>
        </Reveal>
      </section>

      <section className="px-5 py-12 md:px-10">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-start gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] md:gap-16">
          <Reveal>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/portrait-fpv.jpg"
              alt={t.alt}
              loading="lazy"
              decoding="async"
              className="aspect-square w-full rounded-2xl object-cover md:aspect-[4/5]"
            />
          </Reveal>
          <Reveal delay={0.12}>
            <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-brand">{t.eyebrow}</p>
            <h1 className="font-serif mt-3 text-[clamp(48px,6vw,80px)] leading-[0.98]">{t.title}</h1>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-neutral-700">
              {t.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <p className="mt-6 text-muted-foreground">
              {t.work}{" "}
              <GenieLink href="/til-virksomheder" className="group inline-flex items-center gap-1 font-medium text-brand">
                {t.workLink}
                <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
              </GenieLink>
            </p>
          </Reveal>
        </div>
      </section>

      <section className="px-5 py-12 md:px-10">
        <div className="mx-auto max-w-[1200px]">
          <Reveal>
            <h2 className={H2}>{t.gearTitle}</h2>
          </Reveal>
          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
            {tools.map((tool, i) => (
              <Reveal key={tool.name} delay={i * 0.08}>
                <div className="flex items-center gap-4 rounded-2xl p-5 ring-1 ring-border">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={tool.logo} alt="" loading="lazy" className="h-11 w-11 rounded-lg object-contain" />
                  <div>
                    <p className="font-semibold">{tool.name}</p>
                    <p className="text-sm text-muted-foreground">{tool.note[t.lang]}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.2} className="mt-4 flex flex-wrap gap-2.5">
            {t.gear.map((g) => (
              <span key={g} className="rounded-full bg-secondary px-4 py-2 text-[15px]">
                {g}
              </span>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="px-5 py-12 md:px-10">
        <div className="mx-auto max-w-[1200px]">
          <Reveal>
            <h2 className={H2}>{t.journey}</h2>
          </Reveal>
          <div className="mt-10 grid grid-cols-1 border-t-2 border-foreground md:grid-cols-3">
            {t.timeline.map((e, i) => (
              <Reveal key={e.year} delay={i * 0.12} className="pt-5 md:pr-8">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={e.image}
                  alt={e.alt}
                  loading="lazy"
                  decoding="async"
                  className="mb-4 aspect-[4/3] w-full rounded-xl object-cover"
                  style={{ objectPosition: e.focus }}
                />
                <span className="font-serif block text-[46px] leading-none text-brand">{e.year}</span>
                <p className="mt-2 text-muted-foreground">{e.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
