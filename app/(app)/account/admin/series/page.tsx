// Atelier des séries : l'administrateur choisit des questions déjà publiées et
// relues, crée un brouillon puis le publie après contrôle serveur des 20 références.
import Link from "next/link";
import { prisma } from "@/lib/database/prisma";
import {
  createPreparedSeries,
  preparedSeriesRequestKey,
  publishPreparedSeries,
} from "./actions";

export const metadata = { title: "Séries d’exercices | Administration" };

export default async function AdminSeriesPage({
  searchParams,
}: {
  searchParams: Promise<{
    programme?: string;
    chapitre?: string;
    brouillon?: string;
    publie?: string;
    erreur?: string;
  }>;
}) {
  const query = await searchParams;
  const programs = await prisma.program.findMany({
    select: { id: true, slug: true, name: true },
    orderBy: { sortOrder: "asc" },
    take: 10,
  });
  const program =
    programs.find((item) => item.slug === query.programme) ?? programs[0];
  const chapters = program
    ? await prisma.questionChapter.findMany({
        where: { programId: program.id },
        select: { id: true, name: true, courseId: true },
        orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
        take: 100,
      })
    : [];
  const chapter =
    chapters.find((item) => item.id === query.chapitre) ?? chapters[0];
  const [questions, lessons, series, key] = await Promise.all([
    chapter
      ? prisma.question.findMany({
          where: {
            programId: program.id,
            chapterId: chapter.id,
            status: "PUBLISHED",
            editorialReviewedAt: { not: null },
          },
          select: {
            id: true,
            externalId: true,
            statement: true,
            passageId: true,
            difficulty: true,
          },
          orderBy: { externalId: "asc" },
          take: 200,
        })
      : Promise.resolve([]),
    program
      ? prisma.lesson.findMany({
          where: { programId: program.id, status: "PUBLISHED" },
          select: { id: true, title: true, courseId: true },
          take: 100,
        })
      : Promise.resolve([]),
    program
      ? prisma.exercise.findMany({
          where: {
            programId: program.id,
            kind: { in: ["PREPARED", "LESSON_PRACTICE"] },
          },
          select: {
            id: true,
            title: true,
            objective: true,
            status: true,
            chapter: { select: { name: true } },
            _count: { select: { questions: true } },
          },
          orderBy: { createdAt: "desc" },
          take: 40,
        })
      : Promise.resolve([]),
    preparedSeriesRequestKey(),
  ]);
  const published = series.find((item) => item.id === query.publie);
  const draft = series.find((item) => item.id === query.brouillon);
  return (
    <main className="mx-auto max-w-5xl space-y-7 px-4 py-10 sm:px-6">
      <header>
        <p className="text-xs uppercase tracking-widest">Administration</p>
        <h1 className="font-serif text-4xl text-primary">Séries d’exercices</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Composez 20 questions existantes. Les modifications futures de la
          banque ne changent pas les tentatives déjà commencées.
        </p>
      </header>
      {query.erreur && (
        <p role="alert" className="border border-red-300 p-3 text-sm">
          Vérifiez les champs, les 20 questions, leurs passages complets et leur
          publication.
        </p>
      )}
      {(draft || published) && (
        <p role="status" className="border border-border p-3 text-sm">
          {published ? "Série publiée" : "Brouillon créé"} :{" "}
          {(published ?? draft)?.title}
        </p>
      )}
      <nav className="flex flex-wrap gap-3">
        {programs.map((item) => (
          <Link
            key={item.id}
            href={`?programme=${item.slug}`}
            className={`border px-3 py-2 text-sm ${item.id === program?.id ? "border-primary" : "border-border"}`}
          >
            {item.name}
          </Link>
        ))}
      </nav>
      {program && (
        <form method="get" className="flex items-end gap-3">
          <input type="hidden" name="programme" value={program.slug} />
          <label className="grid gap-1 text-sm">
            Chapitre
            <select
              name="chapitre"
              defaultValue={chapter?.id}
              className="h-10 border border-border bg-background px-3"
            >
              {chapters.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </select>
          </label>
          <button className="border border-primary px-4 py-2 text-sm">
            Afficher
          </button>
        </form>
      )}
      {chapter && (
        <form
          action={createPreparedSeries}
          className="space-y-5 border border-border bg-card p-5"
        >
          <h2 className="font-serif text-2xl">
            Créer une série · {chapter.name}
          </h2>
          <input type="hidden" name="programId" value={program.id} />
          <input type="hidden" name="chapterId" value={chapter.id} />
          <input type="hidden" name="requestKey" value={key} />
          <label className="grid gap-1 text-sm">
            Titre
            <input
              name="title"
              required
              maxLength={120}
              className="border border-border bg-background p-2"
            />
          </label>
          <label className="grid gap-1 text-sm">
            Objectif pédagogique
            <textarea
              name="objective"
              required
              maxLength={300}
              rows={2}
              className="border border-border bg-background p-2"
            />
          </label>
          <label className="grid gap-1 text-sm">
            Durée cible (minutes)
            <input
              name="targetMinutes"
              type="number"
              min={5}
              max={120}
              defaultValue={20}
              required
              className="w-32 border border-border bg-background p-2"
            />
          </label>
          <label className="grid gap-1 text-sm">
            Leçon associée (facultatif)
            <select
              name="lessonId"
              className="border border-border bg-background p-2"
            >
              <option value="">Aucune</option>
              {lessons
                .filter(
                  (item) =>
                    !chapter.courseId || item.courseId === chapter.courseId,
                )
                .map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.title}
                  </option>
                ))}
            </select>
          </label>
          <fieldset>
            <legend className="font-semibold">
              Choisir exactement 20 questions
            </legend>
            <p className="mt-1 text-xs text-muted-foreground">
              Les questions d’un même texte doivent être sélectionnées ensemble.
              Jusqu’à 200 questions relues sont affichées ; affinez la banque
              avant de composer une série plus large.
            </p>
            <div className="mt-3 max-h-96 space-y-2 overflow-y-auto">
              {questions.map((item, index) => (
                <label
                  key={item.id}
                  className="flex gap-3 border border-border p-3 text-sm"
                >
                  <input type="checkbox" name="questionIds" value={item.id} />
                  <span className="grid shrink-0 gap-1 text-xs">
                    Ordre
                    <input
                      type="number"
                      name={`order-${item.id}`}
                      defaultValue={index + 1}
                      min={1}
                      max={200}
                      className="w-16 border border-border bg-background px-2 py-1"
                    />
                  </span>
                  <span>
                    #{item.externalId} · {item.statement.slice(0, 170)}
                    {item.statement.length > 170 ? "…" : ""}
                    <span className="block text-xs text-muted-foreground">
                      Difficulté {item.difficulty}
                      {item.passageId ? " · texte commun" : ""}
                    </span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
          <button className="bg-primary px-5 py-3 text-sm text-primary-foreground">
            Créer le brouillon
          </button>
        </form>
      )}
      <section>
        <h2 className="font-serif text-2xl">Séries récentes</h2>
        <div className="mt-3 space-y-3">
          {series.map((item) => (
            <article
              key={item.id}
              className="flex flex-wrap items-center justify-between gap-3 border border-border bg-card p-4"
            >
              <div>
                <h3 className="font-semibold">{item.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {item.chapter?.name} · {item._count.questions} questions ·{" "}
                  {item.status === "PUBLISHED" ? "Publiée" : "Brouillon"}
                </p>
              </div>
              {item.status === "DRAFT" && (
                <form action={publishPreparedSeries}>
                  <input type="hidden" name="seriesId" value={item.id} />
                  <button className="border border-primary px-4 py-2 text-sm">
                    Publier
                  </button>
                </form>
              )}
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
