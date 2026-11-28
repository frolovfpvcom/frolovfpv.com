"use client";

import { Check, Plus } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { useLang, useT } from "@/lib/lang";
import { FAQ } from "@/lib/faq";

const texts = {
  da: {
    eyebrow: "Til virksomheder",
    title: "Dronevideo til mæglere, hoteller og restauranter",
    lead: "En FPV-drone flyver hele vejen igennem i ét skud. Det viser, hvordan et sted føles, på en måde billeder ikke kan.",
    whyTitle: "Hvorfor FPV?",
    compare: [
      { name: "Billeder", text: "Ét rum ad gangen. Man skal selv gætte, hvordan det hele hænger sammen." },
      { name: "Håndholdt kamera", text: "Kommer rundt indenfor, men ryster og kan ikke komme op i luften." },
      { name: "Almindelig drone", text: "Flotte skud oppefra, men kan ikke flyve ind i huset." },
      { name: "FPV-drone", text: "Ét sammenhængende skud: gennem døre, tæt forbi møbler og op over taget." },
    ],
    branches: [
      {
        id: "maeglere",
        tag: "Ejendomsmæglere",
        title: "Køberne forstår boligen før fremvisningen",
        text: "En boligtur i ét skud viser, hvor store rummene er, og hvordan de ligger i forhold til hinanden.",
        points: ["Til boligportaler, jeres hjemmeside og Instagram", "Dem der kommer til fremvisning, ved hvad de kommer til"],
        image: "/projekter/fortunfortet-fpv-drone.jpg",
      },
      {
        id: "hoteller-restauranter",
        tag: "Hoteller og restauranter",
        title: "Vis stemningen, ikke bare værelset",
        text: "Ind ad døren, forbi baren og ud på terrassen. Gæsterne ser stedet, før de booker.",
        points: ["Til booking-sider, annoncer og sociale medier", "Ét optag, flere klip"],
        image: "/intro-5.jpg",
      },
      {
        id: "sociale-medier",
        tag: "Butikker, fitness og events",
        title: "Reels der stopper scrollet",
        text: "Bevægelse helt tæt på fanger blikket i et feed fyldt med stillbilleder.",
        points: ["Klip i 9:16 til Reels og TikTok", "I skiller jer ud fra konkurrenterne"],
        image: "/projekter/pande-ram.jpg",
      },
    ],
    getTitle: "Det får I",
    getLead: "Fast pris, aftalt før jeg flyver.",
    get: [
      "Én one-take-video af stedet",
      "Et klip i 16:9 til hjemmesiden",
      "Et klip i 9:16 til Reels og TikTok",
      "Farver og musik klar til brug",
    ],
    stepsTitle: "Sådan foregår det",
    steps: [
      { name: "Vi snakker sammen", text: "Hvad skal videoen vise, og hvor skal den bruges?" },
      { name: "Jeg flyver", text: "Jeg planlægger ruten og flyver den, til skuddet sidder." },
      { name: "Jeg klipper", text: "Farver, musik og formater til der, hvor I skal bruge den." },
      { name: "I får videoen", text: "Klar til at lægge op med det samme." },
    ],
    faqTitle: "Spørgsmål og svar",
  },
  en: {
    eyebrow: "For businesses",
    title: "Drone video for estate agents, hotels and restaurants",
    lead: "An FPV drone flies all the way through in one shot. It shows how a place feels, in a way photos can't.",
    whyTitle: "Why FPV?",
    compare: [
      { name: "Photos", text: "One room at a time. You have to guess how it all fits together." },
      { name: "Handheld camera", text: "Gets around inside, but it shakes and can't go up into the air." },
      { name: "Regular drone", text: "Great shots from above, but it can't fly into the house." },
      { name: "FPV drone", text: "One continuous shot: through doors, close past furniture and up over the roof." },
    ],
    branches: [
      {
        id: "maeglere",
        tag: "Estate agents",
        title: "Buyers understand the home before the viewing",
        text: "A home tour in one shot shows how big the rooms are and how they sit next to each other.",
        points: ["For property portals, your website and Instagram", "The people who come to the viewing know what they're coming to"],
        image: "/projekter/fortunfortet-fpv-drone.jpg",
      },
      {
        id: "hoteller-restauranter",
        tag: "Hotels and restaurants",
        title: "Show the atmosphere, not just the room",
        text: "In through the door, past the bar and out onto the terrace. Guests see the place before they book.",
        points: ["For booking sites, ads and social media", "One shoot, several clips"],
        image: "/intro-5.jpg",
      },
      {
        id: "sociale-medier",
        tag: "Shops, gyms and events",
        title: "Reels that stop the scroll",
        text: "Close-up motion catches the eye in a feed full of still photos.",
        points: ["9:16 clips for Reels and TikTok", "You stand out from your competitors"],
        image: "/projekter/pande-ram.jpg",
      },
    ],
    getTitle: "What you get",
    getLead: "A fixed price, agreed before I fly.",
    get: ["One one-take video of the place", "A 16:9 cut for your website", "A 9:16 cut for Reels and TikTok", "Colour and music ready to use"],
    stepsTitle: "How it works",
    steps: [
      { name: "We talk", text: "What should the video show, and where will it be used?" },
      { name: "I fly", text: "I plan the route and fly it until the shot is right." },
      { name: "I edit", text: "Colour, music and formats for wherever you'll use it." },
      { name: "You get the video", text: "Ready to post right away." },
    ],
    faqTitle: "Questions and answers",
  },
};

const H2 = "font-serif text-[clamp(40px,5vw,60px)] leading-[1.02]";

/** What FPV does for a business: why it beats the alternatives, what it does per kind of
    business, what you get, how it works, and the usual questions. */
export function Business() {
  const t = useT(texts);
  const { lang } = useLang();

  return (
    <>
      <section className="px-5 pb-12 pt-32 md:px-10 md:pt-44">
        <Reveal className="mx-auto max-w-[1200px]">
          <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-brand">{t.eyebrow}</p>
          <h1 className="font-serif mt-3 max-w-[15ch] text-[clamp(48px,6.6vw,88px)] leading-[0.98]">{t.title}</h1>
          <p className="mt-5 max-w-[58ch] text-lg text-muted-foreground">{t.lead}</p>
        </Reveal>
      </section>

      <section className="px-5 py-12 md:px-10">
        <div className="mx-auto max-w-[1200px]">
          <Reveal>
            <h2 className={H2}>{t.whyTitle}</h2>
          </Reveal>
          <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
            {t.compare.map((c, i) => {
              const best = i === t.compare.length - 1;
              return (
                <Reveal key={c.name} delay={i * 0.1} className="h-full">
                  <div className={`h-full rounded-2xl p-6 ${best ? "bg-brand-soft ring-2 ring-brand" : "ring-1 ring-border"}`}>
                    <h3 className={`text-lg font-semibold tracking-tight ${best ? "text-brand" : ""}`}>{c.name}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{c.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="px-5 py-12 md:px-10">
        <div className="mx-auto max-w-[1200px]">
          {t.branches.map((b, i) => (
            <div
              key={b.id}
              id={b.id}
              className="grid scroll-mt-28 grid-cols-1 items-center gap-6 border-t border-border py-10 md:grid-cols-2 md:gap-14 md:py-14"
            >
              <Reveal className={i % 2 === 1 ? "md:order-2" : ""}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={b.image} alt="" loading="lazy" decoding="async" className="aspect-[4/3] w-full rounded-2xl object-cover" />
              </Reveal>
              <Reveal delay={0.12}>
                <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-brand">{b.tag}</p>
                <h3 className="font-serif mt-2 text-[clamp(32px,3.6vw,44px)] leading-[1.05]">{b.title}</h3>
                <p className="mt-3 text-muted-foreground">{b.text}</p>
                <ul className="mt-5 space-y-2">
                  {b.points.map((p) => (
                    <li key={p} className="flex gap-3">
                      <Check size={18} className="mt-1 shrink-0 text-brand" />
                      {p}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          ))}
        </div>
      </section>

      <section className="px-5 py-12 md:px-10">
        <Reveal className="mx-auto grid max-w-[1200px] grid-cols-1 gap-8 rounded-3xl bg-secondary p-7 md:grid-cols-2 md:gap-10 md:p-12">
          <div>
            <h2 className={H2}>{t.getTitle}</h2>
            <p className="mt-3 text-lg text-muted-foreground">{t.getLead}</p>
          </div>
          <ul className="space-y-3 self-center text-[17px]">
            {t.get.map((g) => (
              <li key={g} className="flex gap-3">
                <Check size={18} className="mt-1 shrink-0 text-brand" />
                {g}
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <section className="px-5 py-12 md:px-10">
        <div className="mx-auto max-w-[1200px]">
          <Reveal>
            <h2 className={H2}>{t.stepsTitle}</h2>
          </Reveal>
          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {t.steps.map((s, i) => (
              <Reveal key={s.name} delay={i * 0.1}>
                <div className="border-t-2 border-foreground pt-4">
                  <span className="font-serif block text-[34px] leading-none text-brand">0{i + 1}</span>
                  <h3 className="mt-3 text-lg font-semibold tracking-tight">{s.name}</h3>
                  <p className="mt-1.5 text-[15px] text-muted-foreground">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-12 md:px-10">
        <div className="mx-auto max-w-[1200px]">
          <Reveal>
            <h2 className={H2}>{t.faqTitle}</h2>
          </Reveal>
          <Reveal delay={0.1} className="mt-8 border-t border-border">
            {FAQ[lang].map((f) => (
              <details key={f.q} className="group border-b border-border">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-medium [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <Plus size={22} className="shrink-0 text-brand transition-transform duration-300 group-open:rotate-45" />
                </summary>
                <p className="max-w-[64ch] pb-6 text-muted-foreground">{f.a}</p>
              </details>
            ))}
          </Reveal>
        </div>
      </section>
    </>
  );
}
