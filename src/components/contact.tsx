"use client";

import { useRef } from "react";
import { ArrowUpRight, Mail } from "lucide-react";
import { useT } from "@/lib/lang";
import { GenieLink } from "@/lib/smooth-scroll";
import { EMAIL } from "@/lib/site";
import { SpiderShotLayer } from "@/components/ui/spider-shot";
import { Reveal } from "@/components/ui/reveal";

type Variant = "home" | "projects" | "business" | "about";

/* Every page ends with this panel, each with its own heading so nothing repeats word for word. */
const headings: Record<"da" | "en", Record<Variant, { title: string; lead: string }>> = {
  da: {
    home: { title: "Skal jeg lave en video?", lead: "Fortæl hvad I vil vise, så vender jeg tilbage med en idé og en fast pris." },
    projects: { title: "Jeres sted kunne være det næste", lead: "Skriv hvad I gerne vil vise frem, så finder vi den rigtige rute sammen." },
    business: { title: "Klar til at blive set?", lead: "Fortæl kort om stedet og hvor videoen skal bruges. Så får I en idé og en fast pris." },
    about: { title: "Lad os tage en snak", lead: "Har I et sted, der fortjener at blive set? Skriv, så finder vi ud af det sammen." },
  },
  en: {
    home: { title: "Shall I make a video?", lead: "Tell me what you want to show, and I'll come back with an idea and a fixed price." },
    projects: { title: "Your place could be next", lead: "Tell me what you'd like to show off, and we'll find the right route together." },
    business: { title: "Ready to be seen?", lead: "Tell me a little about the place and where the video will be used. You'll get an idea and a fixed price." },
    about: { title: "Let's talk", lead: "Got a place that deserves to be seen? Write to me and we'll work it out together." },
  },
};

const texts = {
  da: { cta: "Få et tilbud", mail: "Skriv en mail", reply: "Jeg svarer inden for 24 timer", offer: "Gratis prøvevideo til de 3 første virksomheder" },
  en: { cta: "Get a quote", mail: "Send an email", reply: "I reply within 24 hours", offer: "Free trial video for the first 3 businesses" },
};

export function Contact({ variant = "home" }: { variant?: Variant }) {
  const panel = useRef<HTMLDivElement>(null);
  const btnBox = useRef<HTMLDivElement>(null);
  const btnLean = useRef<HTMLDivElement>(null);
  const t = useT(texts);
  const h = useT(headings)[variant];

  return (
    <section id="kontakt" className="px-5 py-16 md:px-10 md:py-24">
      <Reveal>
        {/* a deep blue panel, so the ask is the thing that stands out at the end of the page */}
        <div
          ref={panel}
          className="relative mx-auto max-w-[1200px] overflow-hidden rounded-3xl bg-brand-deep px-5 py-16 text-center text-white md:px-16 md:py-24"
        >
          {/* after 5 s standing still a stickman pops out of the button, webs the mouse and yanks it onto the button */}
          <SpiderShotLayer areaRef={panel} targetRef={btnBox} leanRef={btnLean} />

          <div className="relative">
            {variant === "home" ? (
              <span className="mb-6 inline-block rounded-full bg-brand-sky/15 px-4 py-1.5 text-sm font-medium text-brand-sky">
                {t.offer}
              </span>
            ) : null}
            <h2 className="font-serif text-[clamp(42px,6vw,76px)] leading-[1]">{h.title}</h2>
            <p className="mx-auto mt-5 max-w-[46ch] text-white/75">{h.lead}</p>

            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <div ref={btnBox} className="inline-flex w-full sm:w-auto">
                <div ref={btnLean} className="inline-flex w-full will-change-transform sm:w-auto">
                  <GenieLink
                    href="/kontakt"
                    className="group inline-flex h-[52px] w-full items-center justify-center gap-2.5 rounded-full bg-white px-8 font-medium text-brand-deep transition-colors hover:bg-brand-soft sm:w-auto"
                  >
                    {t.cta}
                    <ArrowUpRight
                      size={16}
                      className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </GenieLink>
                </div>
              </div>
              <a
                href={`mailto:${EMAIL}`}
                className="inline-flex h-[52px] w-full items-center justify-center gap-2.5 rounded-full px-7 font-medium text-white ring-1 ring-white/45 transition-colors hover:bg-white/10 sm:w-auto"
              >
                <Mail size={16} />
                {t.mail}
              </a>
            </div>
            <p className="mt-6 text-sm text-brand-sky">{t.reply}</p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
