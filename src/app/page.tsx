import { Hero } from "@/components/hero";
import { AboutStrip, Branches, FeaturedClips } from "@/components/home";
import { Contact } from "@/components/contact";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "FPV-dronevideo til virksomheder i København | Frolov FPV",
  description:
    "FPV-dronevideo der flyver hele vejen igennem i ét skud: boligture til ejendomsmæglere, video til hoteller og restauranter og Reels til sociale medier. Få et tilbud.",
  path: "/",
});

/* The front page, kept short: the intro video with what the site is, who Peter helps, the
   three best clips, the contact panel, and one line about Peter under it (Peter's wish). */
export default function Home() {
  return (
    <main>
      <Hero />
      <Branches />
      <FeaturedClips />
      <Contact variant="home" />
      <AboutStrip />
    </main>
  );
}
