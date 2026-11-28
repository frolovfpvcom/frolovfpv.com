import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Peter Frolov, FPV-pilot | Frolov FPV",
  description: "Mød Peter Frolov, 17-årig FPV-pilot. Fra fjernstyrede fly til FPV-dronevideo for virksomheder, og det udstyr han flyver og klipper med.",
  path: "/om-mig",
});

export default function OmMigPage() {
  return (
    <main className="flex-1">
      <About />
      <Contact variant="about" />
    </main>
  );
}
