import type { Metadata } from "next";
import { CLIPS, EMAIL, INSTAGRAM_URL, SITE_URL } from "@/lib/site";
import { FAQ } from "@/lib/faq";

const NAME = "Frolov FPV";

/** Title, description, canonical address and share card for one page. Each page targets its
    own search words, so the pages don't compete with each other. */
export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "da_DK",
      siteName: NAME,
      url: path,
      title,
      description,
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

/** Who is behind the site: the business and Peter, for search engines (schema.org). */
export function siteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": `${SITE_URL}/#business`,
        name: NAME,
        url: SITE_URL,
        email: EMAIL,
        image: `${SITE_URL}/opengraph-image.png`,
        logo: `${SITE_URL}/images/logo.svg`,
        description:
          "FPV-dronevideo til virksomheder: boligture til ejendomsmæglere, video til hoteller og restauranter og indhold til sociale medier.",
        areaServed: { "@type": "City", name: "København" },
        founder: { "@id": `${SITE_URL}/#peter` },
        sameAs: [INSTAGRAM_URL],
        knowsAbout: ["FPV-drone", "Dronevideo", "Boligvideo", "One-take video", "House tour"],
      },
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#peter`,
        name: "Peter Frolov",
        jobTitle: "FPV-pilot",
        url: `${SITE_URL}/om-mig`,
        image: `${SITE_URL}/images/portrait-fpv.jpg`,
        sameAs: [INSTAGRAM_URL],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: NAME,
        url: SITE_URL,
        inLanguage: "da",
        publisher: { "@id": `${SITE_URL}/#business` },
      },
    ],
  };
}

/** The videos on /projekter, so they can show up in video search. */
export function videosJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": CLIPS.map((c) => ({
      "@type": "VideoObject",
      name: `${c.title.da}: FPV-dronevideo`,
      description: c.text.da,
      thumbnailUrl: `${SITE_URL}${c.poster}`,
      contentUrl: `${SITE_URL}${c.video}`,
      uploadDate: c.uploadDate,
      duration: c.duration,
      publisher: { "@id": `${SITE_URL}/#business` },
    })),
  };
}

/** The questions on /til-virksomheder, so Google can show the answers in the results. */
export function faqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.da.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

/** A <script type="application/ld+json"> with the data, safe to put in the page. */
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // escape "<" so the JSON can never close the script tag
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
