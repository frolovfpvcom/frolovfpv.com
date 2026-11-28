import { Business } from "@/components/business";
import { Contact } from "@/components/contact";
import { faqJsonLd, JsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Dronevideo til ejendomsmæglere, hoteller og restauranter | Frolov FPV",
  description:
    "Boligvideo med FPV-drone, house tours og one-take video til hoteller, restauranter og sociale medier. Sådan foregår det, hvad I får, og svar på de typiske spørgsmål.",
  path: "/til-virksomheder",
});

export default function TilVirksomhederPage() {
  return (
    <main className="flex-1">
      <JsonLd data={faqJsonLd()} />
      <Business />
      <Contact variant="business" />
    </main>
  );
}
