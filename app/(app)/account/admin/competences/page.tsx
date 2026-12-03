// Référentiel éditorial des compétences précises. Les questions et les leçons
// ne sont liées qu'après choix explicite de l'administrateur.
import Link from "next/link";
import { prisma } from "@/lib/database/prisma";
import {
  createCompetencyAction,
  publishCompetencyAction,
  updateCompetencyAction,
} from "./actions";

export const metadata = { title: "Compétences | Administration" };

export default async function CompetenciesPage({
  searchParams,
}: {
  searchParams: Promise<{
    programme?: string;
    chapitre?: string;
    erreur?: string;
    enregistre?: string;
    publie?: string;
    modifie?: string;
    edition?: string;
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
  const [questions, lessons, competencies] = await Promise.all([
    chapter
      ? prisma.question.findMany({
          where: { chapterId: chapter.id, programId: program.id },
          select: { id: true, externalId: true, statement: true },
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
    chapter
      ? prisma.competency.findMany({
          where: { chapterId: chapter.id },
          select: {
            id: true,
            title: true,
            status: true,
            _count: { select: { questions: true, lessons: true } },
          },
          orderBy: { createdAt: "desc" },
          take: 100,
        })
      : Promise.resolve([]),
  ]);
  const editing =
    query.edition && chapter
      ? await prisma.competency.findFirst({
          where: { id: query.edition, chapterId: chapter.id },
          select: {
            id: true,
            title: true,
            questions: { select: { questionId: true, isPrimary: true } },
            lessons: { select: { lessonId: true }, take: 1 },
          },
        })
      : null;
  const selected = new Map(
    editing?.questions.map((link) => [link.questionId, link.isPrimary]) ?? [],
  );
  return (
    <main className="mx-auto max-w-5xl space-y-7 px-4 py-10 sm:px-6">
      <header>
        <p className="text-xs uppercase tracking-widest">Administration</p>
        <h1 className="font-serif text-4xl text-primary">Compétences</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Définissez les notions précises et liez les questions vérifiées. Une
          question peut avoir plusieurs compétences, dont une principale au
          maximum.
        </p>
      </header>
      {query.erreur && (
        <p role="alert" className="border border-red-300 p-3 text-sm">
          Vérifiez le chapitre, les liens et l’absence de compétence principale
          déjà définie.
        </p>
      )}
      {(query.enregistre || query.publie || query.modifie) && (
        <p role="status" className="border border-border p-3 text-sm">
          {query.publie
            ? "Compétence publiée."
            : query.modifie
              ? "Compétence modifiée."
              : "Compétence enregistrée comme brouillon."}
        </p>
      )}
      <nav className="flex flex-wrap gap-3">
        {programs.map((item) => (
          <Link
            key={item.id}
            href={`?programme=${item.slug}`}
            className="border border-border px-3 py-2 text-sm"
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
              className="border border-border bg-background p-2"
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
          action={editing ? updateCompetencyAction : createCompetencyAction}
          className="space-y-5 border border-border bg-card p-5"
        >
          <h2 className="font-serif text-2xl">
            {editing ? "Modifier" : "Nouvelle compétence"} · {chapter.name}
          </h2>
          <input type="hidden" name="chapterId" value={chapter.id} />
          {editing && <input type="hidden" name="id" value={editing.id} />}
          <label className="grid gap-1 text-sm">
            Notion précise
            <input
              name="title"
              defaultValue={editing?.title ?? ""}
              maxLength={120}
              required
              className="border border-border bg-background p-2"
            />
          </label>
          <label className="grid gap-1 text-sm">
            Leçon associée (facultatif)
            <select
              name="lessonId"
              defaultValue={editing?.lessons[0]?.lessonId ?? ""}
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
            <legend className="font-semibold">Questions concernées</legend>
            <p className="mt-1 text-xs text-muted-foreground">
              La case « principale » est facultative. Jusqu’à 200 questions sont
              affichées.
            </p>
            <div className="mt-3 max-h-96 space-y-2 overflow-auto">
              {questions.map((item) => (
                <div key={item.id} className="border border-border p-3 text-sm">
                  <label className="flex gap-2">
                    <input
                      type="checkbox"
                      name="questionIds"
                      value={item.id}
                      defaultChecked={selected.has(item.id)}
                    />
                    #{item.externalId} · {item.statement.slice(0, 150)}
                  </label>
                  <label className="ml-6 mt-1 flex gap-2 text-xs">
                    <input
                      type="checkbox"
                      name="primaryIds"
                      value={item.id}
                      defaultChecked={selected.get(item.id) ?? false}
                    />
                    Compétence principale
                  </label>
                </div>
              ))}
            </div>
          </fieldset>
          <button className="bg-primary px-5 py-3 text-sm text-primary-foreground">
            {editing ? "Enregistrer les modifications" : "Créer le brouillon"}
          </button>
        </form>
      )}
      <section>
        <h2 className="font-serif text-2xl">Compétences du chapitre</h2>
        <div className="mt-3 space-y-2">
          {competencies.map((item) => (
            <article
              key={item.id}
              className="flex items-center justify-between border border-border bg-card p-4"
            >
              <div>
                <h3 className="font-semibold">{item.title}</h3>
                <p className="text-xs text-muted-foreground">
                  {item._count.questions} questions · {item._count.lessons}{" "}
                  leçons ·{" "}
                  {item.status === "PUBLISHED" ? "Publiée" : "Brouillon"}
                </p>
              </div>
              <Link
                href={`?programme=${program.slug}&chapitre=${chapter.id}&edition=${item.id}`}
                className="border border-border px-3 py-2 text-sm"
              >
                Modifier
              </Link>
              {item.status === "DRAFT" && (
                <form action={publishCompetencyAction}>
                  <input type="hidden" name="id" value={item.id} />
                  <button className="border border-primary px-3 py-2 text-sm">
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
