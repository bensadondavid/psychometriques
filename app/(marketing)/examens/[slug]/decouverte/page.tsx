// Présentation publique de la découverte. Le lecteur et les réponses restent
// dans le compte après authentification.
import Link from "next/link";
import { notFound, redirect } from "next/navigation";

import { getCurrentSession } from "@/lib/auth/get-current-session";
import { getPublicProgram } from "@/lib/content/catalog";
import {
  getDiscoverySeries,
  isReadyDiscoverySeries,
} from "@/lib/discovery/attempt";
import {
  discoveryAuthUrl,
  discoveryReturnUrl,
} from "@/lib/discovery/return-url";

type Props = { params: Promise<{ slug: string }> };
export const dynamic = "force-dynamic";

export default async function DiscoveryPresentationPage({ params }: Props) {
  const { slug } = await params;
  const program = getPublicProgram(slug);
  if (!program) notFound();
  const session = await getCurrentSession();
  if (session) redirect(discoveryReturnUrl(slug));

  const series = await getDiscoverySeries(slug);
  const ready = series && isReadyDiscoverySeries(series);

  return (
    <main className="wrap block-space">
      <Link href={`/examens/${slug}`} className="under">
        Retour à {program.name}
      </Link>
      <section className="opening">
        <p className="eyebrow">{program.name} · 20 questions</p>
        <h1>
          Série <em>découverte</em>
        </h1>
        {ready ? (
          <>
            <h2>{series.title}</h2>
            <p className="intro">
              Une seule découverte est enregistrée par examen. Connectez-vous
              pour commencer. Vous pourrez consulter votre résultat et les
              explications avant de choisir une formule.
            </p>
            <div className="actions justify-center">
              <Link
                href={discoveryAuthUrl("/sign-up", slug)}
                className="action"
              >
                Créer un compte
              </Link>
              <Link className="under" href={discoveryAuthUrl("/sign-in", slug)}>
                Se connecter
              </Link>
            </div>
          </>
        ) : (
          <p className="intro">La série n’est pas disponible pour le moment.</p>
        )}
      </section>
    </main>
  );
}
