import { Exam } from "@/components/marketing/vitrine/exam";
import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Préparer les Psychométriques | Psychométriques.fr",
  description:
    "Comprenez les épreuves verbales et quantitatives. Testez la rédaction, les ratios et les corrigés avant de choisir une préparation.",
};
export default function Page() {
  return <Exam index={0} />;
}
