import { Exam } from "@/components/marketing/vitrine/exam";
import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Préparer YAELNET en français | Psychométriques.fr",
  description:
    "Préparez les exercices en hébreu avec des explications en français. Découvrez la lecture, les accords et les reformulations.",
};
export default function Page() {
  return <Exam index={2} />;
}
