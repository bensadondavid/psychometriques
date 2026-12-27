import { Method } from "@/components/marketing/sections";
import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { getPublicProgram, publicPrograms } from "@/lib/content/catalog";
import {
  getDiscoverySeries,
  isReadyDiscoverySeries,
} from "@/lib/discovery/attempt";

type PageProps = { params: Promise<{ slug: string }> };
export const dynamic = "force-dynamic";

export function generateStaticParams() {
  return publicPrograms.map((program) => ({ slug: program.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const program = getPublicProgram(slug);
  if (!program) return {};
  return {
    title: program.name,
    description: program.description,
  };
}

export default async function ExamPage({ params }: PageProps) {
  const { slug } = await params;
  const program = getPublicProgram(slug);
  if (!program) notFound();
  const discovery = await getDiscoverySeries(slug);
  const ready = discovery && isReadyDiscoverySeries(discovery);

  const guide =
    program.slug === "psychometriques"
      ? "/psychometriques"
      : program.slug === "amirnet"
        ? "/langues#amirnet"
        : "/langues#yael";
  return (
    <main>
      <section className="wrap block-space split exam">
        <div>
          <Link className="under" href="/examens">
            Tous les examens
          </Link>
          <h1>{program.name}</h1>
          <p className="intro">{program.subject}</p>
          <Link href={guide} className="under">
            Consulter le programme <ArrowRight size={16} />
          </Link>
        </div>
        <div className="notice">
          <p className="eyebrow">Série découverte</p>
          <h2>20 questions</h2>
          {ready ? (
            <>
              <p>
                Connectez-vous pour répondre aux questions. Votre résultat et le
                corrigé sont enregistrés dans votre espace avant tout choix de
                formule.
              </p>
              <Link className="action" href={`/examens/${slug}/decouverte`}>
                Accéder à la série <ArrowRight size={16} />
              </Link>
            </>
          ) : (
            <p>
              La série de {program.name} n’est pas disponible pour le moment.
              Vous pouvez déjà consulter le programme.
            </p>
          )}
        </div>
      </section>
      <Method />
    </main>
  );
}
