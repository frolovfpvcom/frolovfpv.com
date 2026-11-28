import { ContactForm } from "@/components/contact-form";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Kontakt: få et tilbud på FPV-dronevideo | Frolov FPV",
  description: "Fortæl hvad I vil vise, så vender Peter tilbage med en idé og en fast pris på FPV-dronevideo til jeres virksomhed.",
  path: "/kontakt",
});

export default function KontaktPage() {
  return (
    <>
      <main className="flex-1">
        <ContactForm />
      </main>
    </>
  );
}
