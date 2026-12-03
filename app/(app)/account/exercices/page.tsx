// Point d'entrée des exercices : catalogue borné, choix libre du chapitre et
// reprise des séances de l'élève. Aucune donnée personnelle n'est mise en cache.
import { randomUUID } from "node:crypto";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { getCurrentSession } from "@/lib/auth/get-current-session";
import { getAccessiblePrograms } from "@/lib/auth/has-program-access";
import { prisma } from "@/lib/database/prisma";
import { listPreparedExercises } from "@/lib/training/catalog";
import { recommendNextExercise } from "@/lib/training/personalized";
import { startExerciseAction } from "./actions";

export const metadata = { title: "Exercices | Psychométriques" };

export default async function ExercisesPage({
  searchParams,
}: {
  searchParams: Promise<{ programme?: string; erreur?: string }>;
}) {
  const session = await getCurrentSession();
  if (!session) redirect("/sign-in");
  const query = await searchParams;
  const programs = await getAccessiblePrograms(session.user.id);
  const program = query.programme
    ? programs.find((item) => item.slug === query.programme)
    : programs[0];
  if (query.programme && !program) notFound();
  const [series, chapters, inProgress, recommendation] = program
    ? await Promise.all([
        listPreparedExercises(session.user.id, program.slug),
        prisma.questionChapter.findMany({
          where: {
            programId: program.id,
            questions: {
              some: {
                status: "PUBLISHED",
                editorialReviewedAt: { not: null },
              },
            },
          },
          select: { id: true, name: true, course: { select: { name: true } } },
          orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
          take: 60,
        }),
        prisma.trainingAttempt.findMany({
          where: {
            userId: session.user.id,
            programId: program.id,
            kind: "EXERCISE",
            status: "IN_PROGRESS",
          },
          select: {
            id: true,
            startedAt: true,
            exercise: { select: { title: true } },
            _count: { select: { questions: true } },
          },
          orderBy: { startedAt: "desc" },
          take: 10,
        }),
        recommendNextExercise(session.user.id, program.slug),
      ])
    : [[], [], [], null];

  return (
    <main className="mx-auto max-w-5xl space-y-8 px-4 py-10 sm:px-6">
      <header>
        <h1 className="font-serif text-4xl text-primary">Exercices</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Séries de 20 questions préparées et séances ciblées par chapitre.
        </p>
      </header>
      {query.erreur && (
        <p role="alert" className="border border-red-300 p-3 text-sm">
          La séance n’a pas pu démarrer. Réessaie ou choisis une autre série.
        </p>
      )}
      {programs.length > 1 && (
        <nav aria-label="Programmes" className="flex flex-wrap gap-3">
          {programs.map((item) => (
            <Link
              key={item.id}
              href={`?programme=${item.slug}`}
              className={`border px-4 py-2 text-sm ${item.id === program?.id ? "border-primary font-semibold" : "border-border"}`}
            >
              {item.name}
            </Link>
          ))}
        </nav>
      )}
      {!program && (
        <p className="border border-border bg-card p-6">
          Aucun programme accessible pour le moment.
        </p>
      )}
      {program && (
        <>
          <h2 className="font-serif text-2xl">{program.name}</h2>
          {inProgress.length > 0 && (
            <section>
              <h3 className="text-xl font-semibold">Reprendre une séance</h3>
              <div className="mt-3 grid gap-2">
                {inProgress.map((item) => (
                  <Link
                    key={item.id}
                    href={`/account/exercices/${item.id}`}
                    className="border border-border bg-card p-4 underline"
                  >
                    {item.exercise?.title ?? "Séance personnalisée"} ·{" "}
                    {item._count.questions} questions ·{" "}
                    {item.startedAt.toLocaleDateString("fr-FR")}
                  </Link>
                ))}
              </div>
            </section>
          )}
          {recommendation && (
            <section className="border border-primary bg-card p-5">
              <h3 className="text-xl font-semibold">
                Prochaine séance conseillée
              </h3>
              <p className="mt-2">
                {recommendation.objective} · environ{" "}
                {recommendation.targetMinutes} min
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                {recommendation.reason}
              </p>
              <form action={startExerciseAction} className="mt-4">
                <input
                  type="hidden"
                  name="kind"
                  value={
                    recommendation.kind === "prepared" ? "prepared" : "chapter"
                  }
                />
                <input
                  type="hidden"
                  name="id"
                  value={
                    recommendation.kind === "prepared"
                      ? recommendation.seriesId
                      : recommendation.chapterId
                  }
                />
                <input type="hidden" name="key" value={randomUUID()} />
                <input type="hidden" name="recommended" value="1" />
                <input type="hidden" name="programSlug" value={program.slug} />
                <input type="hidden" name="mode" value="LEARNING" />
                <button className="bg-primary px-4 py-2 text-sm text-primary-foreground">
                  Lancer
                </button>
              </form>
            </section>
          )}
          <section>
            <h3 className="text-xl font-semibold">Séries préparées</h3>
            {series.length === 0 ? (
              <p className="mt-3 text-sm text-muted-foreground">
                Aucune série publiée pour ce programme.
              </p>
            ) : (
              <div className="mt-3 grid gap-3">
                {series.map((item) => (
                  <article
                    key={item.id}
                    className="border border-border bg-card p-5"
                  >
                    <h4 className="font-serif text-xl">{item.title}</h4>
                    <p className="mt-1 text-sm">{item.objective}</p>
                    <p className="mt-2 text-xs text-muted-foreground">
                      {item.chapter?.name ?? item.course?.name ?? "Programme"} ·{" "}
                      {item._count.questions} questions
                      {item.targetMinutes ? ` · ${item.targetMinutes} min` : ""}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-3">
                      {(["LEARNING", "EXAM"] as const).map((mode) => (
                        <form action={startExerciseAction} key={mode}>
                          <input type="hidden" name="kind" value="prepared" />
                          <input type="hidden" name="id" value={item.id} />
                          <input
                            type="hidden"
                            name="key"
                            value={randomUUID()}
                          />
                          <input type="hidden" name="mode" value={mode} />
                          <button className="border border-primary px-4 py-2 text-sm">
                            {mode === "LEARNING" ? "Apprentissage" : "Test"}
                          </button>
                        </form>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
          <section>
            <h3 className="text-xl font-semibold">Choisir un chapitre</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Les questions sont sélectionnées au lancement selon tes séances
              précédentes. Une série peut être plus courte si le stock vérifié
              est limité.
            </p>
            {chapters.length === 0 ? (
              <p className="mt-3 text-sm">
                Aucun chapitre avec questions publiées.
              </p>
            ) : (
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {chapters.map((chapter) => (
                  <form
                    key={chapter.id}
                    action={startExerciseAction}
                    className="border border-border bg-card p-4"
                  >
                    <h4 className="font-semibold">{chapter.name}</h4>
                    <p className="text-xs text-muted-foreground">
                      {chapter.course?.name}
                    </p>
                    <input type="hidden" name="kind" value="chapter" />
                    <input type="hidden" name="id" value={chapter.id} />
                    <input type="hidden" name="key" value={randomUUID()} />
                    <button
                      name="mode"
                      value="LEARNING"
                      className="mt-3 border border-primary px-3 py-2 text-sm"
                    >
                      Apprentissage
                    </button>
                    <button
                      name="mode"
                      value="EXAM"
                      className="ml-2 mt-3 border border-primary px-3 py-2 text-sm"
                    >
                      Test
                    </button>
                  </form>
                ))}
              </div>
            )}
          </section>
        </>
      )}
    </main>
  );
}
