import type { Metadata } from "next";
import { Accueil } from "@/components/marketing/accueil/accueil";

export const metadata: Metadata = {
  title: "Préparation aux Psychométriques, à AMIRNET et à YAELNET",
  description:
    "Organisez vos révisions en français pour les Psychométriques, AMIRNET et YAELNET. Essayez une question, consultez le corrigé et découvrez quelle notion revoir.",
};

export default function Home() {
  return <Accueil />;
}
