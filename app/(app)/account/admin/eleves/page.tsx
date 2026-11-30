import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";

import { getCurrentSession } from "@/lib/auth/get-current-session";
import { isActiveAdmin } from "@/lib/auth/is-active-admin";
import { prisma } from "@/lib/database/prisma";

export const metadata: Metadata = { title: "Suivi des élèves | Administration" };

type Search = { q?: string; eleve?: string; examen?: string; page?: string };
type ChapterRow = {
  id: string;
  name: string;
  sortOrder: number;
  distinctQuestions: number;
  series: number;
  answeredQuestions: number;
  firstCorrect: number;
  totalAnswers: number;
  helps: number;
  recentErrors: number;
  recentAnswered: number;
  recentCorrect: number;
  previousAnswered: number;
  previousCorrect: number;
};

function link(q: string, page: number, studentId: string, exam: string) {
  const params = new URLSearchParams();
  if (q) params.set("q", q);
  if (page > 1) params.set("page", String(page));
  if (studentId) params.set("eleve", studentId);
  if (exam) params.set("examen", exam);
  return `/account/admin/eleves?${params}`;
}

export default async function AdminStudentsPage({ searchParams }: { searchParams: Promise<Search> }) {
  const session = await getCurrentSession();
  if (!session) redirect("/sign-in");
  if (!(await isActiveAdmin(session.user.id))) redirect("/account/home");

  const raw = await searchParams;
  const q = (raw.q ?? "").trim().slice(0, 80);
  const studentId = (raw.eleve ?? "").slice(0, 100);
  const requestedPage = Number(raw.page);
  const page = Number.isSafeInteger(requestedPage) && requestedPage > 0 ? Math.min(requestedPage, 10000) : 1;
  const where = { role: "user" as const, ...(q ? { OR: [
    { name: { contains: q, mode: "insensitive" as const } },
    { email: { contains: q, mode: "insensitive" as const } },
  ] } : {}) };
  const [students, total, programs, selectedStudent] = await Promise.all([
    prisma.user.findMany({ where, orderBy: [{ createdAt: "desc" }, { id: "asc" }], skip: (page - 1) * 25, take: 25,
      select: { id: true, name: true, email: true } }),
    prisma.user.count({ where }),
    prisma.program.findMany({ where: { slug: { in: ["psychometriques", "amirnet", "yaelnet"] } },
      orderBy: { sortOrder: "asc" }, select: { id: true, name: true, slug: true } }),
    studentId ? prisma.user.findFirst({ where: { id: studentId, role: "user" },
      select: { id: true, name: true, email: true } }) : Promise.resolve(null),
  ]);
  const selectedProgram = programs.find((program) => program.slug === raw.examen) ?? programs[0];
  const choices = selectedStudent && !students.some((student) => student.id === selectedStudent.id)
    ? [selectedStudent, ...students] : students;

  let chapters: ChapterRow[] = [];
  let discovery: { id: string; completedAt: Date | null; correct: number; total: number }[] = [];
  let recentAttempts: { id: string; kind: string; status: string; startedAt: Date; questions: number }[] = [];
  let plans: { id: string; version: number; status: string; source: string; sessions: number; reasons: string[] }[] = [];
  let schemaReady = false;
  if (selectedStudent && selectedProgram) {
    const [state] = await prisma.$queryRaw<{ ready: boolean }[]>`
      SELECT to_regclass('public.training_attempt') IS NOT NULL
        AND to_regclass('public.revision_plan') IS NOT NULL AS ready`;
    schemaReady = state?.ready === true;
    const [chapterRows, discoveries, attempts, revisionPlans] = await Promise.all([
      schemaReady ? prisma.$queryRaw<ChapterRow[]>`
        WITH facts AS (
          SELECT q.id, q."questionId", q."chapterId", q."attemptId", t."startedAt"
          FROM "training_attempt" t
          JOIN "training_attempt_question" q ON q."attemptId" = t.id
          WHERE t."userId" = ${selectedStudent.id} AND t."programId" = ${selectedProgram.id}
        )
        SELECT c.id, c.name, c."sortOrder",
          count(DISTINCT f."questionId")::int AS "distinctQuestions",
          count(DISTINCT f."attemptId")::int AS "series",
          count(first_answer."isCorrect")::int AS "answeredQuestions",
          count(first_answer."isCorrect") FILTER (WHERE first_answer."isCorrect" = true)::int AS "firstCorrect",
          coalesce(sum(answer_counts.n), 0)::int AS "totalAnswers",
          coalesce(sum(help_counts.n), 0)::int AS "helps",
          count(first_answer."isCorrect") FILTER (
            WHERE first_answer."isCorrect" = false AND f."startedAt" >= now() - interval '30 days'
          )::int AS "recentErrors",
          count(first_answer."isCorrect") FILTER (WHERE f."startedAt" >= now() - interval '30 days')::int AS "recentAnswered",
          count(first_answer."isCorrect") FILTER (WHERE first_answer."isCorrect" = true AND f."startedAt" >= now() - interval '30 days')::int AS "recentCorrect",
          count(first_answer."isCorrect") FILTER (WHERE f."startedAt" >= now() - interval '60 days' AND f."startedAt" < now() - interval '30 days')::int AS "previousAnswered",
          count(first_answer."isCorrect") FILTER (WHERE first_answer."isCorrect" = true AND f."startedAt" >= now() - interval '60 days' AND f."startedAt" < now() - interval '30 days')::int AS "previousCorrect"
        FROM "question_chapter" c
        LEFT JOIN facts f ON f."chapterId" = c.id
        LEFT JOIN LATERAL (
          SELECT a."isCorrect" FROM "training_answer" a
          WHERE a."attemptQuestionId" = f.id ORDER BY a.number LIMIT 1
        ) first_answer ON true
        LEFT JOIN LATERAL (
          SELECT count(*)::int AS n FROM "training_answer" a WHERE a."attemptQuestionId" = f.id
        ) answer_counts ON true
        LEFT JOIN LATERAL (
          SELECT count(*)::int AS n FROM "training_help" h WHERE h."attemptQuestionId" = f.id
        ) help_counts ON true
        WHERE c."programId" = ${selectedProgram.id}
        GROUP BY c.id, c.name, c."sortOrder"
        ORDER BY c."sortOrder", c.name` : Promise.resolve([]),
      prisma.discoveryAttempt.findMany({ where: { userId: selectedStudent.id, status: "COMPLETED",
        exercise: { programId: selectedProgram.id, kind: "DISCOVERY" } },
        orderBy: { completedAt: "desc" }, take: 5,
        select: { id: true, completedAt: true, questions: { select: { answer: { select: { isCorrect: true } } } } } }),
      schemaReady ? prisma.trainingAttempt.findMany({ where: { userId: selectedStudent.id, programId: selectedProgram.id },
        orderBy: { startedAt: "desc" }, take: 10,
        select: { id: true, kind: true, status: true, startedAt: true, _count: { select: { questions: true } } } }) : Promise.resolve([]),
      schemaReady ? prisma.revisionPlan.findMany({ where: { userId: selectedStudent.id, programId: selectedProgram.id,
        status: { in: ["ACTIVE", "PROPOSED"] } }, orderBy: { proposedAt: "desc" }, take: 5,
        select: { id: true, version: true, status: true, source: true,
          _count: { select: { sessions: true } },
          sessions: { orderBy: { position: "asc" }, take: 3, select: { reason: true } } } }) : Promise.resolve([]),
    ]);
    chapters = chapterRows;
    discovery = discoveries.map((item) => ({ id: item.id, completedAt: item.completedAt,
      correct: item.questions.filter((question) => question.answer?.isCorrect).length, total: item.questions.length }));
    recentAttempts = attempts.map((item) => ({ id: item.id, kind: item.kind, status: item.status,
      startedAt: item.startedAt, questions: item._count.questions }));
    plans = revisionPlans.map((item) => ({ id: item.id, version: item.version, status: item.status,
      source: item.source, sessions: item._count.sessions, reasons: item.sessions.map((session) => session.reason) }));
  }

  return <main className="space-y-7 p-5 md:p-8">
    <header><p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#9b7a48]">Administration · Progression</p>
      <h1 className="mt-3 font-serif text-4xl text-primary">Suivi des élèves</h1>
      <p className="mt-3 text-sm text-muted-foreground">Consultez les réponses observées et les programmes de révision par examen.</p></header>

    <section className="space-y-4 border border-border bg-card p-5">
      <form method="get" className="flex flex-wrap items-end gap-3">
        <label className="grid gap-1 text-sm">Rechercher un élève
          <input name="q" defaultValue={q} maxLength={80} className="min-w-64 border border-border bg-background px-3 py-2" placeholder="Nom ou courriel" /></label>
        <input type="hidden" name="examen" value={selectedProgram?.slug ?? ""} />
        <button className="border border-primary bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">Rechercher</button>
      </form>
      <form method="get" className="flex flex-wrap items-end gap-3">
        <input type="hidden" name="q" value={q} /><input type="hidden" name="page" value={page} />
        <label className="grid gap-1 text-sm">Élève
          <select name="eleve" defaultValue={selectedStudent?.id ?? ""} className="min-w-64 border border-border bg-background px-3 py-2">
            <option value="">Choisir un élève</option>
            {choices.map((student) => <option key={student.id} value={student.id}>{student.name} · {student.email}</option>)}
          </select></label>
        <label className="grid gap-1 text-sm">Examen
          <select name="examen" defaultValue={selectedProgram?.slug ?? ""} className="border border-border bg-background px-3 py-2">
            {programs.map((program) => <option key={program.id} value={program.slug}>{program.name}</option>)}
          </select></label>
        <button className="border border-primary px-4 py-2 text-sm font-semibold text-primary">Afficher</button>
      </form>
      <div className="flex gap-4 text-sm text-muted-foreground">
        <span>{total} élève{total > 1 ? "s" : ""} trouvé{total > 1 ? "s" : ""}</span>
        {page > 1 && <Link className="text-primary underline" href={link(q, page - 1, selectedStudent?.id ?? "", selectedProgram?.slug ?? "")}>Précédents</Link>}
        {page * 25 < total && <Link className="text-primary underline" href={link(q, page + 1, selectedStudent?.id ?? "", selectedProgram?.slug ?? "")}>Suivants</Link>}
      </div>
    </section>

    {selectedStudent && selectedProgram && <>
      <section><h2 className="font-serif text-2xl text-primary">{selectedStudent.name} · {selectedProgram.name}</h2>
        <p className="text-sm text-muted-foreground">{selectedStudent.email}</p></section>
      {!schemaReady && <p className="border border-amber-500/50 bg-amber-50 p-4 text-sm text-amber-900">Le suivi d’entraînement sera disponible après l’application de la migration Prisma préparée. Les découvertes existantes restent consultables ci-dessous.</p>}
      <section className="border border-border bg-card p-5"><h2 className="font-serif text-xl text-primary">Progression par chapitre</h2>
        <p className="mt-2 text-sm text-muted-foreground">Le taux porte sur la première réponse à chaque question présentée. Les erreurs récentes couvrent 30 jours.</p>
        <div className="mt-4 overflow-x-auto"><table className="w-full min-w-[850px] text-left text-sm">
          <thead><tr className="border-b border-border"><th className="py-2">Chapitre</th><th>Questions distinctes</th><th>Séries</th><th>1er essai</th><th>Essais supplémentaires</th><th>Aides</th><th>Erreurs récentes</th><th>Évolution</th></tr></thead>
          <tbody>{chapters.map((chapter) => <tr key={chapter.id} className="border-b border-border/60">
            <th className="py-3 pr-4 font-medium">{chapter.name}</th><td>{chapter.distinctQuestions}</td><td>{chapter.series}</td>
            <td>{chapter.answeredQuestions ? `${chapter.firstCorrect}/${chapter.answeredQuestions}${chapter.answeredQuestions < 5 ? " · peu de données" : ""}` : "—"}</td>
            <td>{Math.max(0, chapter.totalAnswers - chapter.answeredQuestions)}</td><td>{chapter.helps}</td><td>{chapter.recentErrors}</td>
            <td>{chapter.recentAnswered >= 5 && chapter.previousAnswered >= 5
              ? `${Math.round(100 * chapter.previousCorrect / chapter.previousAnswered)} % → ${Math.round(100 * chapter.recentCorrect / chapter.recentAnswered)} %`
              : "Données insuffisantes"}</td></tr>)}</tbody>
        </table></div>
        {!chapters.some((chapter) => chapter.answeredQuestions) && <p className="mt-4 text-sm text-muted-foreground">Aucune réponse d’entraînement enregistrée pour cet examen.</p>}
      </section>
      <section className="grid gap-5 lg:grid-cols-3">
        <div className="border border-border bg-card p-5"><h2 className="font-serif text-xl text-primary">Découverte initiale</h2>
          {discovery.length ? <ul className="mt-3 space-y-2 text-sm">{discovery.map((item) => <li key={item.id}>{item.correct}/{item.total} · {item.completedAt?.toLocaleDateString("fr-FR") ?? "Date inconnue"}</li>)}</ul> :
            <p className="mt-3 text-sm text-muted-foreground">Aucune découverte associée au compte.</p>}</div>
        <div className="border border-border bg-card p-5"><h2 className="font-serif text-xl text-primary">Dernières séries</h2>
          {recentAttempts.length ? <ul className="mt-3 space-y-2 text-sm">{recentAttempts.map((item) => <li key={item.id}>{item.startedAt.toLocaleDateString("fr-FR")} · {item.kind === "TEST" ? "Test" : "Exercice"} · {item.questions} questions · {item.status}</li>)}</ul> :
            <p className="mt-3 text-sm text-muted-foreground">Aucune série d’entraînement.</p>}</div>
        <div className="border border-border bg-card p-5"><h2 className="font-serif text-xl text-primary">Programmes de révision</h2>
          {plans.length ? <ul className="mt-3 space-y-3 text-sm">{plans.map((item) => <li key={item.id}>Version {item.version} · {item.status === "ACTIVE" ? "Actif" : "À valider"} · {item.sessions} séances · {item.source === "AI" ? "IA" : "Règles"}
            {item.reasons.length > 0 && <ul className="ml-4 mt-1 list-disc text-muted-foreground">{item.reasons.map((reason, index) => <li key={index}>{reason}</li>)}</ul>}</li>)}</ul> :
            <p className="mt-3 text-sm text-muted-foreground">Aucun planning proposé.</p>}</div>
      </section>
    </>}
  </main>;
}
