import type { Lang } from "@/lib/lang";

/* Questions and answers on /til-virksomheder. They are also sent to search engines as
   structured data, so Google can show them right in the results. */
export const FAQ: Record<Lang, { q: string; a: string }[]> = {
  da: [
    {
      q: "Er det sikkert at flyve indendørs?",
      a: "Indendørs flyver jeg med en cinewhoop: en lille, let drone med skærme rundt om propellerne, lavet til at flyve tæt på møbler og mennesker. Vi gennemgår ruten sammen, før jeg letter.",
    },
    {
      q: "Hvad hvis det regner?",
      a: "Så finder vi en ny dag til de udendørs skud. Indendørs optagelser kan som regel gennemføres alligevel.",
    },
    {
      q: "Må vi bruge videoen overalt?",
      a: "Ja. I får filerne og må bruge dem på hjemmesiden, sociale medier, i annoncer og på boligportaler. Jeg spørger kun, om jeg må vise videoen blandt mine projekter.",
    },
    {
      q: "Hvor lang tid tager det?",
      a: "Det afhænger af stedet. En boligtur kan som regel optages på en formiddag, og I får den færdige video få dage efter.",
    },
  ],
  en: [
    {
      q: "Is it safe to fly indoors?",
      a: "Indoors I fly a cinewhoop: a small, light drone with guards around the propellers, made for flying close to furniture and people. We go through the route together before I take off.",
    },
    {
      q: "What if it rains?",
      a: "Then we find a new day for the outdoor shots. Indoor filming can usually go ahead anyway.",
    },
    {
      q: "Can we use the video anywhere?",
      a: "Yes. You get the files and can use them on your website, social media, in ads and on property portals. I only ask whether I may show the video among my projects.",
    },
    {
      q: "How long does it take?",
      a: "It depends on the place. A home tour can usually be filmed in a morning, and you get the finished video a few days later.",
    },
  ],
};
