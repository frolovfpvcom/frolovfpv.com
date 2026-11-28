import type { Lang } from "@/lib/lang";

/** The live address. Used for canonical links, the sitemap and the share cards. */
export const SITE_URL = "https://frolovfpv.com";

export const EMAIL = "peterfrolov09@gmail.com";
export const INSTAGRAM_URL = "https://www.instagram.com/frolovfpv/";

export type Clip = {
  slug: string;
  title: Record<Lang, string>;
  /** Short second line: kind and length. */
  meta: Record<Lang, string>;
  /** One or two lines on what the shot shows (Projekter page). */
  text: Record<Lang, string>;
  /** Still shown before the video plays. */
  poster: string;
  /** Light 720p file for the muted preview and for phones. */
  preview: string;
  /** Full-quality file for the big player. */
  video: string;
  aspect: number;
  /** ISO 8601 length, for search engines. */
  duration: string;
  uploadDate: string;
};

/* Peter's videos, best first. The front page shows the first three, Projekter shows them all.
   To add one: put the files in /public/clips (a 1080p file and a 720p copy) and a still in
   /public/projekter, then add an entry here. */
export const CLIPS: Clip[] = [
  {
    slug: "showreel",
    title: { da: "Showreel 2026", en: "Showreel 2026" },
    meta: { da: "Det bedste fra 2026 · 0:16", en: "The best of 2026 · 0:16" },
    text: {
      da: "Et udpluk af mine bedste skud: tæt på bygninger, gennem åbninger og ud i det fri.",
      en: "A selection of my best shots: close to buildings, through openings and out into the open.",
    },
    poster: "/intro-5.jpg",
    preview: "/intro-5-720.mp4",
    video: "/intro-5.mp4",
    aspect: 16 / 9,
    duration: "PT16S",
    uploadDate: "2026-11-19",
  },
  {
    slug: "panoram",
    title: { da: "Panoram", en: "Panoram" },
    meta: { da: "Natur · 0:13", en: "Nature · 0:13" },
    text: {
      da: "Lavt hen over en blomstereng og op over trætoppene i ét roligt skud.",
      en: "Low across a meadow of flowers and up over the treetops in one calm shot.",
    },
    poster: "/projekter/pande-ram.jpg",
    preview: "/clips/pande-ram-720.mp4",
    video: "/clips/pande-ram.mp4",
    aspect: 16 / 9,
    duration: "PT13S",
    uploadDate: "2026-11-02",
  },
  {
    slug: "fortunfortet",
    title: { da: "Fortunfortet", en: "Fortun Fort" },
    meta: { da: "Fæstning · 0:18", en: "Fortress · 0:18" },
    text: {
      da: "Hen over den gamle fæstning og tæt forbi murene, uden et eneste klip.",
      en: "Across the old fortress and close past the walls, without a single cut.",
    },
    poster: "/projekter/fortunfortet-fpv-drone.jpg",
    preview: "/clips/fortunfortet-fpv-drone-720.mp4",
    video: "/clips/fortunfortet-fpv-drone.mp4",
    aspect: 16 / 9,
    duration: "PT19S",
    uploadDate: "2026-11-27",
  },
];
