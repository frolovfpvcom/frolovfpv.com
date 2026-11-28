"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { GenieLink } from "@/lib/smooth-scroll";
import { useT } from "@/lib/lang";

const texts = {
  da: {
    title: "FPV-dronevideo til virksomheder",
    lead: "Boligture, hoteller og restauranter filmet i ét flydende skud, inde fra og ud.",
    quote: "Få et tilbud",
    work: "Se projekter",
  },
  en: {
    title: "FPV drone video for businesses",
    lead: "Home tours, hotels and restaurants filmed in one flowing shot, from inside to out.",
    quote: "Get a quote",
    work: "See projects",
  },
};

/* The intro video fills the first screen. On top: what the site is about in one line, and the
   two things a visitor should do next. The text glides in once the page has loaded. */
export function Hero() {
  const t = useT(texts);
  const reduced = useReducedMotion();
  const rise = (delay: number) => ({
    initial: { opacity: 0, y: 26 },
    animate: { opacity: 1, y: 0 },
    transition: reduced ? { duration: 0 } : { duration: 1, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <header className="relative h-[100svh] min-h-[560px] w-full overflow-hidden bg-neutral-900 text-white">
      <video
        autoPlay
        loop
        muted
        playsInline
        // the first frame shows at once while the clip loads
        poster="/intro-5.jpg"
        className="absolute inset-0 h-full w-full object-cover"
      >
        {/* phones get a lighter 720p file, so the first screen starts quickly there too */}
        <source src="/intro-5-720.mp4" type="video/mp4" media="(max-width: 767px)" />
        <source src="/intro-5.mp4" type="video/mp4" />
      </video>

      {/* darken the top for the menu and the bottom for the text */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-black/45 to-transparent" />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />

      {/* on phones the bottom padding keeps the buttons clear of the glass menu at the bottom */}
      <div className="relative mx-auto flex h-full max-w-[1200px] flex-col justify-end px-5 pb-[calc(max(14px,env(safe-area-inset-bottom))+100px)] md:px-10 md:pb-16">
        <motion.h1 {...rise(0.15)} className="font-serif max-w-[12ch] text-[clamp(50px,7.4vw,96px)] leading-[0.98]">
          {t.title}
        </motion.h1>
        <motion.p {...rise(0.3)} className="mt-4 max-w-[46ch] text-[17px] text-white/85 md:mt-5 md:text-xl">
          {t.lead}
        </motion.p>
        <motion.div {...rise(0.45)} className="mt-7 flex flex-col gap-3 sm:flex-row md:mt-8">
          <GenieLink
            href="/kontakt"
            className="group inline-flex h-[52px] items-center justify-center gap-2.5 rounded-full bg-white px-8 text-[15px] font-medium text-neutral-900 transition-colors hover:bg-brand-soft"
          >
            {t.quote}
            <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5" />
          </GenieLink>
          <GenieLink
            href="/projekter"
            className="inline-flex h-[52px] items-center justify-center rounded-full px-8 text-[15px] font-medium text-white ring-1 ring-white/55 transition-colors hover:bg-white/10"
          >
            {t.work}
          </GenieLink>
        </motion.div>
      </div>
    </header>
  );
}
