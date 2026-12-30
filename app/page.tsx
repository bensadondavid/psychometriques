import type { Metadata } from "next";
import { Accueil } from "@/components/marketing/accueil/accueil";

export const metadata: Metadata = {
  title: "Préparation aux Psychométriques, à AMIRNET et à YAELNET",
  description:
    "Essayez une question et découvrez comment organiser vos révisions grâce aux corrigés expliqués et au suivi quotidien. Préparation en français aux examens en Israël.",
};

export default function Home() {
  return <Accueil />;
}
