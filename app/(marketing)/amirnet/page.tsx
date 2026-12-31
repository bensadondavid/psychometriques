import { Exam } from "@/components/marketing/vitrine/exam";
import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Préparer AMIRNET en français | Psychométriques.fr",
  description:
    "Travaillez les phrases à compléter, les reformulations et la lecture en anglais. Explorez les compétences et essayez cinq questions corrigées.",
};
export default function Page() {
  return <Exam index={1} />;
}
