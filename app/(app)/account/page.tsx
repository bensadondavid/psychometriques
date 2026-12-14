// Entrée du compte : les résultats de découverte restent accessibles même
// lorsque l'élève n'a pas encore ouvert l'espace de préparation.
import Link from "next/link";
import { redirect } from "next/navigation";

import { getCurrentSession } from "@/lib/auth/get-current-session";
import { hasPreparationAccess } from "@/lib/auth/require-preparation-access";
import { publicPrograms } from "@/lib/content/catalog";
import { prisma } from "@/lib/database/prisma";

export default async function AccountPage() {
  const session = await getCurrentSession();
  if (!session) redirect("/sign-in");
  if (await hasPreparationAccess(session.user.id)) redirect("/account/home");

  const [attempts, trial] = await Promise.all([
    prisma.discoveryAttempt.findMany({
      where: {
        userId: session.user.id,
        exercise: { kind: "DISCOVERY" },
        program: { slug: { in: publicPrograms.map((program) => program.slug) } },
      },
      select: { status: true, program: { select: { slug: true } } },
      take: publicPrograms.length,
    }),
    prisma.programTrial.findUnique({
      where: { userId: session.user.id },
      select: { endsAt: true },
    }),
  ]);
  const attemptByProgram = new Map(attempts.map((attempt) => [attempt.program.slug, attempt.status]));
  const hasCompletedDiscovery = attempts.some((attempt) => attempt.status === "COMPLETED");
  const trialExpired = trial && trial.endsAt <= new Date();

  return (
    <div className="mx-auto max-w-4xl px-5 py-10 sm:px-8 sm:py-14">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9b7a48]">Votre compte</p>
      <h1 className="mt-3 font-serif text-4xl text-primary sm:text-5xl">Votre point de départ</h1>
      <p className="mt-5 max-w-2xl leading-7 text-muted-foreground">
        Vos découvertes et leurs corrections sont conservées ici. La préparation complète s’ouvre avec un essai gratuit actif ou un accès payé.
      </p>
      {trialExpired && (
        <p role="status" className="mt-6 border border-primary/30 bg-primary/5 p-4 text-sm">
          Votre essai gratuit est terminé. Vous pouvez toujours consulter vos résultats et choisir une offre pour poursuivre votre préparation.
        </p>
      )}

      <section className="mt-10" aria-labelledby="discoveries-heading">
        <h2 id="discoveries-heading" className="font-serif text-2xl text-primary">Vos séries découvertes</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          {publicPrograms.map((program) => {
            const status = attemptByProgram.get(program.slug);
            const href = status === "COMPLETED"
              ? `/account/decouverte?examen=${program.slug}`
              : `/account/decouverte/${program.slug}`;
            const action = status === "COMPLETED" ? "Voir mon résultat"
              : status === "IN_PROGRESS" ? "Reprendre la série" : "Voir la découverte";
            return (
              <article key={program.slug} className="flex flex-col border border-border bg-card p-5">
                <h3 className="font-serif text-xl text-primary">{program.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {status === "COMPLETED" ? "Résultat et corrections enregistrés"
                    : status === "IN_PROGRESS" ? "Série en cours" : "Découverte à faire"}
                </p>
                <Link href={href} className="mt-6 text-sm font-semibold text-primary underline underline-offset-4">
                  {action}
                </Link>
              </article>
            );
          })}
        </div>
      </section>

      <section className="mt-10 border-t border-border pt-8" aria-labelledby="access-heading">
        <h2 id="access-heading" className="font-serif text-2xl text-primary">Poursuivre la préparation</h2>
        <p className="mt-3 max-w-2xl leading-7 text-muted-foreground">
          {hasCompletedDiscovery
            ? "Votre découverte servira de point de départ à votre futur tableau de bord. Consultez les formules ou commencez l’essai gratuit de 72 heures, sans carte bancaire, si vous y êtes éligible."
            : "Terminez une découverte pour obtenir un premier bilan. Vous pourrez ensuite consulter les formules et, si vous y êtes éligible, commencer l’essai gratuit de 72 heures sans carte bancaire."}
        </p>
        <Link href="/account/abonnement" className="mt-5 inline-flex min-h-11 items-center bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground">
          Voir les formules
        </Link>
      </section>
    </div>
  );
}
