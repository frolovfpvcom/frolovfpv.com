import { Projects } from "@/components/projects";
import { Contact } from "@/components/contact";
import { JsonLd, pageMetadata, videosJsonLd } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "FPV-dronevideoer: projekter | Frolov FPV",
  description: "Se FPV-dronevideoer filmet, fløjet og klippet af Peter Frolov: one-takes tæt på bygninger, gennem åbninger og hen over naturen.",
  path: "/projekter",
});

export default function ProjekterPage() {
  return (
    <main className="flex-1">
      <JsonLd data={videosJsonLd()} />
      <Projects />
      <Contact variant="projects" />
    </main>
  );
}
