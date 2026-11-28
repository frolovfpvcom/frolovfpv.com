import type { MetadataRoute } from "next";
import { CLIPS, SITE_URL } from "@/lib/site";

/** The list of pages Google should find, with the videos on Projekter. */
export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number) => ({
    url: `${SITE_URL}${path}`,
    lastModified: new Date(),
    priority,
  });
  return [
    { ...page("", 1), images: [`${SITE_URL}/intro-5.jpg`] },
    page("/til-virksomheder", 0.9),
    {
      ...page("/projekter", 0.8),
      videos: CLIPS.map((c) => ({
        title: c.title.da,
        thumbnail_loc: `${SITE_URL}${c.poster}`,
        description: c.text.da,
        content_loc: `${SITE_URL}${c.video}`,
      })),
    },
    { ...page("/om-mig", 0.6), images: [`${SITE_URL}/images/portrait-fpv.jpg`] },
    page("/kontakt", 0.7),
  ];
}
