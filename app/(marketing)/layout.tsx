import Link from "next/link";
import { MarketingHeader } from "@/components/marketing/marketing-header";
import { publicPrograms } from "@/lib/content/catalog";
import "./marketing.css";

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="marketing">
      <MarketingHeader />
      {children}
      <footer>
        <div className="wrap">
          <div>
            <Link className="brand" href="/">
              Psychometriques.fr
            </Link>
            <p className="mt-4 max-w-xs">
              La préparation en français aux examens d’entrée à l’université en
              Israël.
            </p>
          </div>
          <div>
            <p className="eyebrow">Préparations</p>
            {publicPrograms.map((p) => (
              <Link key={p.slug} href={`/examens/${p.slug}`}>
                {p.name}
              </Link>
            ))}
          </div>
          <div>
            <p className="eyebrow">Ressources</p>
            <Link href="/psychometriques">Guide des Psychométriques</Link>
            <Link href="/langues">Guide des langues</Link>
            <Link href="/#question">Exemple corrigé</Link>
            <Link href="/faq">Questions fréquentes</Link>
          </div>
          <div>
            <p className="eyebrow">Accès</p>
            <Link href="/tarifs">Tarifs</Link>
            <Link href="/sign-in">Connexion</Link>
            <Link href="/sign-up">Créer un compte</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
