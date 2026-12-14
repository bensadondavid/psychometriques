// Présentation publique de la découverte. Le lecteur et les réponses restent
// dans le compte après authentification.
import Link from "next/link";
import { notFound, redirect } from "next/navigation";

import { getCurrentSession } from "@/lib/auth/get-current-session";
import { getPublicProgram } from "@/lib/content/catalog";
import { getDiscoverySeries, isReadyDiscoverySeries } from "@/lib/discovery/attempt";
import { discoveryAuthUrl, discoveryReturnUrl } from "@/lib/discovery/return-url";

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
    <main className="mx-auto max-w-3xl px-6 py-12 md:py-16">
      <Link href={`/examens/${slug}`} className="text-sm text-primary underline underline-offset-4">Retour à {program.name}</Link>
      <p className="mt-9 text-sm font-semibold uppercase tracking-widest text-muted-foreground">Découverte · {program.name}</p>
      <h1 className="mt-3 font-serif text-4xl text-primary">Votre série découverte</h1>
      {ready ? (
        <div className="mt-8 rounded-sm border border-border bg-card p-6">
          <p className="leading-7">{series.title} · 20 questions. Créez un compte ou connectez-vous pour commencer. Votre résultat sera enregistré et les explications seront disponibles avant le choix d’un abonnement.</p>
          <div className="mt-6 flex flex-wrap gap-4">
            <Link href={discoveryAuthUrl("/sign-up", slug)} className="rounded-sm bg-primary px-5 py-3 font-medium text-primary-foreground">Créer un compte</Link>
            <Link href={discoveryAuthUrl("/sign-in", slug)} className="rounded-sm border border-primary px-5 py-3 font-medium text-primary">Se connecter</Link>
          </div>
        </div>
      ) : (
        <p className="mt-8 rounded-sm border border-border bg-card p-6 text-muted-foreground">La série de 20 questions est en préparation. Elle sera proposée ici après sélection et publication des questions.</p>
      )}
    </main>
  );
}
