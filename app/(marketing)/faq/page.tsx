import { FAQ } from "@/components/marketing/vitrine/faq";
import { Sample } from "@/components/marketing/vitrine/sample";
import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Questions fréquentes | Psychométriques.fr",
  description:
    "Trouvez les réponses à vos questions sur les examens, les exercices, les corrigés, les tarifs et le compte.",
};
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ rubrique?: string }>;
}) {
  const pricing = (await searchParams).rubrique === "tarifs";
  return (
    <main className="vitrine">
      <FAQ key={String(pricing)} pricing={pricing} />
      <Sample title="Envie d’essayer ?" choose />
    </main>
  );
}
