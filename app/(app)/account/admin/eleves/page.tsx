import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";

import { getCurrentSession } from "@/lib/auth/get-current-session";
import { isActiveAdmin } from "@/lib/auth/is-active-admin";
import { prisma } from "@/lib/database/prisma";
import { isActiveTrial } from "@/lib/billing/program-trial";

// Dossier privé : une recherche bornée précède toute lecture des résultats.
// Les agrégats restent séparés par élève et ne sont jamais mis en cache partagé.
export const metadata: Metadata = { title: "Suivi des élèves | Administration" };

type Search = { q?: string; eleve?: string; examen?: string };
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
type ModuleRow = { id: string; program: string; module: string; answered: number; correct: number; series: number };
type WeekRow = { bucket: number; answered: number; correct: number };
type TestRow = { domain: string; tests: number; average: number };
type FinishedRow = { kind: string; series: number; average: number };

function link(q: string, studentId: string, exam: string) {
  const params = new URLSearchParams();
  if (q) params.set("q", q);
  if (studentId) params.set("eleve", studentId);
  if (exam) params.set("examen", exam);
  return `/account/admin/eleves?${params}`;
}

export default async function AdminStudentsPage({ searchParams }: { searchParams: Promise<Search> }) {
  const session = await getCurrentSession();
  if (!session) redirect("/sign-in");
  if (!(await isActiveAdmin(session.user.id))) redirect("/account/home");

  const raw = await searchParams;
  const q = typeof raw.q === "string" ? raw.q.trim().slice(0, 80) : "";
  const studentId = typeof raw.eleve === "string" ? raw.eleve.slice(0, 100) : "";
  const searched = q.length >= 2;
  const where = { role: "user" as const, ...(q ? { OR: [
    { name: { contains: q, mode: "insensitive" as const } },
    { email: { contains: q, mode: "insensitive" as const } },
  ] } : {}) };
  const [students, programs, selectedStudent] = await Promise.all([
    searched ? prisma.user.findMany({ where, orderBy: [{ name: "asc" }, { id: "asc" }], take: 10,
      select: { id: true, name: true, email: true } }) : Promise.resolve([]),
    prisma.program.findMany({ where: { slug: { in: ["psychometriques", "amirnet", "yaelnet"] } },
      orderBy: { sortOrder: "asc" }, select: { id: true, name: true, slug: true } }),
    searched && studentId ? prisma.user.findFirst({ where: { id: studentId, role: "user" },
      select: { id: true, name: true, email: true, createdAt: true } }) : Promise.resolve(null),
  ]);
  const selectedProgram = programs.find((program) => program.slug === raw.examen) ?? programs[0];

  let chapters: ChapterRow[] = [];
  let discovery: { id: string; completedAt: Date | null; correct: number; total: number }[] = [];
  let recentAttempts: { id: string; kind: string; status: string; startedAt: Date; questions: number }[] = [];
  let plans: { id: string; version: number; status: string; source: string; sessions: number; reasons: string[] }[] = [];
  let access: { program: { name: string }; startsAt: Date; endsAt: Date; revokedAt: Date | null }[] = [];
  let trial: { programSlugs: string[]; startedAt: Date; endsAt: Date; revokedAt: Date | null } | null = null;
  let modules: ModuleRow[] = [];
  let weeks: WeekRow[] = [];
  let tests: TestRow[] = [];
  let finished: FinishedRow[] = [];
  let paymentTotals: { currency: "EUR" | "ILS"; minor: number }[] = [];
  let schemaReady = false;
  let resultsReady = false;
  if (selectedStudent && selectedProgram) {
    const [state] = await prisma.$queryRaw<{ ready: boolean; results: boolean }[]>`
      SELECT to_regclass('public.training_attempt') IS NOT NULL
        AND to_regclass('public.revision_plan') IS NOT NULL AS ready,
        to_regclass('public.training_attempt_result') IS NOT NULL AS results`;
    schemaReady = state?.ready === true;
    resultsReady = state?.results === true;
    const [chapterRows, discoveries, attempts, revisionPlans] = await Promise.all([
      schemaReady ? prisma.$queryRaw<ChapterRow[]>`
        WITH facts AS (
          SELECT q.id, q."questionId", q."chapterId", q."attemptId"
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
            WHERE first_answer."isCorrect" = false AND first_answer."answeredAt" >= now() - interval '30 days'
          )::int AS "recentErrors",
          count(first_answer."isCorrect") FILTER (WHERE first_answer."answeredAt" >= now() - interval '30 days')::int AS "recentAnswered",
          count(first_answer."isCorrect") FILTER (WHERE first_answer."isCorrect" = true AND first_answer."answeredAt" >= now() - interval '30 days')::int AS "recentCorrect",
          count(first_answer."isCorrect") FILTER (WHERE first_answer."answeredAt" >= now() - interval '60 days' AND first_answer."answeredAt" < now() - interval '30 days')::int AS "previousAnswered",
          count(first_answer."isCorrect") FILTER (WHERE first_answer."isCorrect" = true AND first_answer."answeredAt" >= now() - interval '60 days' AND first_answer."answeredAt" < now() - interval '30 days')::int AS "previousCorrect"
        FROM "question_chapter" c
        LEFT JOIN facts f ON f."chapterId" = c.id
        LEFT JOIN LATERAL (
          SELECT a."isCorrect", a."answeredAt" FROM "training_answer" a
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
    [access, trial, modules, weeks, tests] = await Promise.all([
      prisma.programAccess.findMany({ where: { userId: selectedStudent.id },
        select: { startsAt: true, endsAt: true, revokedAt: true, program: { select: { name: true } } },
        orderBy: { startsAt: "desc" } }),
      // L'essai est distinct des droits Stripe et reste visible après expiration.
      prisma.programTrial.findUnique({ where: { userId: selectedStudent.id },
        select: { programSlugs: true, startedAt: true, endsAt: true, revokedAt: true } }),
      schemaReady ? prisma.$queryRaw<ModuleRow[]>`
        SELECT COALESCE(co.id, ch.id) AS id, p.name AS program, COALESCE(co.name, ch.name) AS module,
          count(a.id)::int AS answered,
          count(a.id) FILTER (WHERE a."isCorrect" = true)::int AS correct,
          count(DISTINCT t.id)::int AS series
        FROM training_attempt t
        JOIN training_attempt_question tq ON tq."attemptId" = t.id
        JOIN training_answer a ON a."attemptQuestionId" = tq.id AND a.number = 1 AND a."isCorrect" IS NOT NULL
        JOIN question_chapter ch ON ch.id = tq."chapterId"
        LEFT JOIN course co ON co.id = ch."courseId"
        JOIN program p ON p.id = t."programId"
        WHERE t."userId" = ${selectedStudent.id} AND t."programId" = ${selectedProgram.id}
        GROUP BY p.id, p.name, COALESCE(co.id, ch.id), COALESCE(co.name, ch.name)
        ORDER BY module` : Promise.resolve([]),
      schemaReady ? prisma.$queryRaw<WeekRow[]>`
        SELECT floor(extract(epoch FROM (now() - a."answeredAt")) / 604800)::int AS bucket,
          count(*)::int AS answered,
          count(*) FILTER (WHERE a."isCorrect" = true)::int AS correct
        FROM training_attempt t
        JOIN training_attempt_question tq ON tq."attemptId" = t.id
        JOIN training_answer a ON a."attemptQuestionId" = tq.id AND a.number = 1 AND a."isCorrect" IS NOT NULL
        WHERE t."userId" = ${selectedStudent.id} AND t."programId" = ${selectedProgram.id}
          AND a."answeredAt" >= now() - interval '84 days'
        GROUP BY bucket` : Promise.resolve([]),
      schemaReady ? prisma.$queryRaw<TestRow[]>`
        WITH scores AS (
          SELECT t.id, tq.domain,
            100.0 * count(*) FILTER (WHERE a."isCorrect" = true) / count(*) AS score
          FROM training_attempt t
          JOIN training_attempt_question tq ON tq."attemptId" = t.id
          JOIN training_answer a ON a."attemptQuestionId" = tq.id AND a.number = 1 AND a."isCorrect" IS NOT NULL
          WHERE t."userId" = ${selectedStudent.id} AND t."programId" = ${selectedProgram.id}
            AND t.kind = 'TEST' AND t.status = 'COMPLETED'
          GROUP BY t.id, tq.domain
        )
        SELECT domain::text AS domain, count(*)::int AS tests, round(avg(score))::int AS average
        FROM scores GROUP BY domain ORDER BY domain` : Promise.resolve([]),
    ]);
    if (resultsReady) {
      // Un résultat est écrit une fois la série terminée ; kind distingue les
      // exercices des tests sans mélanger leurs moyennes.
      finished = await prisma.$queryRaw<FinishedRow[]>`
        SELECT t.kind::text AS kind, count(*)::int AS series,
          round(avg(r."rawPercent"))::int AS average
        FROM training_attempt_result r
        JOIN training_attempt t ON t.id = r."attemptId"
        WHERE r."userId" = ${selectedStudent.id} AND r."programId" = ${selectedProgram.id}
          AND t.status = 'COMPLETED'
        GROUP BY t.kind ORDER BY t.kind`;
    }
    // Agrégation par devise : un paiement ILS ne devient jamais un montant EUR calculé par l'application.
    const paymentGroups = await prisma.stripePayment.groupBy({
      by: ["chargedCurrency"], where: { userId: selectedStudent.id,
        status: { in: ["PAID", "PARTIALLY_REFUNDED", "REFUNDED"] } },
      _sum: { chargedAmountMinor: true, refundedAmountMinor: true },
    });
    paymentTotals = paymentGroups.map((item) => ({ currency: item.chargedCurrency,
      minor: (item._sum.chargedAmountMinor ?? 0) - (item._sum.refundedAmountMinor ?? 0) }));
  }

  return <main className="space-y-7 p-5 md:p-8">
    <header><p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#9b7a48]">Administration · Progression</p>
      <h1 className="mt-3 font-serif text-4xl text-primary">Suivi des élèves</h1>
      <p className="mt-3 text-sm text-muted-foreground">Consultez les réponses observées et les programmes de révision par examen.</p></header>

    <section className="space-y-4 border border-border bg-card p-5">
      <form method="get" className="flex flex-wrap items-end gap-3">
        <label className="grid gap-1 text-sm">Rechercher un élève
          <input name="q" type="search" defaultValue={q} minLength={2} maxLength={80} className="min-w-64 border border-border bg-background px-3 py-2" placeholder="Nom ou courriel, 2 caractères minimum" /></label>
        <button className="border border-primary bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">Rechercher</button>
      </form>
      {searched && <div className="space-y-2 text-sm">
        <p className="font-medium">Résultats de recherche</p>
        {students.length ? students.map((student) => <Link key={student.id} href={link(q, student.id, selectedProgram?.slug ?? "")} className="block border-b border-border py-2 text-primary underline">{student.name} · {student.email} — ouvrir le dossier</Link>) : <p className="text-muted-foreground">Aucun élève trouvé.</p>}
        {students.length === 10 && <p className="text-xs text-muted-foreground">Seuls les 10 premiers résultats sont affichés. Précisez la recherche.</p>}
      </div>}
    </section>

    {selectedStudent && selectedProgram && <>
      <section><h2 className="font-serif text-2xl text-primary">{selectedStudent.name}</h2>
        <p className="text-sm text-muted-foreground">{selectedStudent.email} · Compte créé le {selectedStudent.createdAt.toLocaleDateString("fr-FR")}</p>
        <form method="get" className="mt-4 flex items-center gap-3 text-sm"><input type="hidden" name="q" value={q} /><input type="hidden" name="eleve" value={selectedStudent.id} />
          <label htmlFor="student-exam">Examen</label><select id="student-exam" name="examen" defaultValue={selectedProgram.slug} className="border border-border bg-background p-2">{programs.map((program) => <option key={program.id} value={program.slug}>{program.name}</option>)}</select>
          <button className="border border-primary px-3 py-2 text-primary">Afficher</button></form></section>
      <section className="grid gap-4 md:grid-cols-2">
        <div className="border border-border bg-card p-5"><h2 className="font-serif text-xl text-primary">Accès aux programmes</h2>
          {access.length ? <ul className="mt-3 space-y-2 text-sm">{access.map((item) => <li key={item.program.name}>{item.program.name} · {!item.revokedAt && item.startsAt <= new Date() && item.endsAt > new Date() ? "Actif" : item.revokedAt ? "Révoqué" : item.startsAt > new Date() ? "À venir" : "Expiré"} · jusqu’au {item.endsAt.toLocaleDateString("fr-FR")}</li>)}</ul> : <p className="mt-3 text-sm text-muted-foreground">Aucun accès enregistré.</p>}
          {trial && <p className="mt-3 text-sm">Essai gratuit · {trial.programSlugs.join(", ")} · {isActiveTrial(trial, new Date()) ? "actif" : trial.revokedAt ? "révoqué" : "expiré"} · jusqu’au {trial.endsAt.toLocaleString("fr-FR", { timeZone: "Asia/Jerusalem" })}</p>}
          <p className="mt-3 text-xs text-muted-foreground">Un droit d’accès ne prouve pas qu’un paiement a été effectué.</p></div>
        <div className="border border-border bg-card p-5"><h2 className="font-serif text-xl text-primary">Total des paiements</h2>
          {paymentTotals.length ? <ul className="mt-3 space-y-1 font-serif text-2xl">{paymentTotals.map((item) => <li key={item.currency}>{new Intl.NumberFormat("fr-FR", { style: "currency", currency: item.currency }).format(item.minor / 100)}</li>)}</ul>
            : <p className="mt-3 text-sm text-muted-foreground">Aucun paiement Stripe confirmé.</p>}
          <p className="mt-2 text-xs text-muted-foreground">Montants facturés, remboursements déduits, regroupés par devise.</p></div>
      </section>
      <section className="grid gap-4 md:grid-cols-2" aria-label="Séries terminées">
        {(["EXERCISE", "TEST"] as const).map((kind) => {
          const summary = finished.find((item) => item.kind === kind);
          return <div key={kind} className="border border-border bg-card p-5"><h2 className="font-serif text-xl text-primary">{kind === "EXERCISE" ? "Exercices terminés" : "Tests terminés"}</h2>
            <p className="mt-3 text-sm">{summary ? `${summary.series} série${summary.series > 1 ? "s" : ""} · ${summary.average} % de réussite brute moyenne` : "Aucun résultat calculé."}</p>
            <p className="mt-2 text-xs text-muted-foreground">Une note normalisée ne sera affichée qu’après validation du barème.</p></div>;
        })}
      </section>
      {!schemaReady && <p className="border border-amber-500/50 bg-amber-50 p-4 text-sm text-amber-900">Le suivi d’entraînement sera disponible après l’application de la migration Prisma préparée. Les découvertes existantes restent consultables ci-dessous.</p>}
      <section className="border border-border bg-card p-5"><h2 className="font-serif text-xl text-primary">Réussite par module · {selectedProgram.name}</h2>
        <p className="mt-2 text-sm text-muted-foreground">Première réponse corrigée, avec ou sans aide ; résultat brut, pas une note officielle.</p>
        {modules.length ? <div className="mt-4 overflow-x-auto"><table className="w-full min-w-[520px] text-left text-sm"><thead><tr className="border-b border-border"><th className="py-2">Module</th><th>Séries</th><th>Réponses</th><th>Réussite</th></tr></thead><tbody>{modules.map((item) => <tr key={item.id} className="border-b border-border/60"><td className="py-2">{item.module}</td><td>{item.series}</td><td>{item.answered}</td><td>{Math.round(100 * item.correct / item.answered)} % {item.answered < 5 ? "· peu de données" : ""}</td></tr>)}</tbody></table></div> : <p className="mt-3 text-sm text-muted-foreground">Aucune réponse d’entraînement.</p>}
      </section>
      <section className="border border-border bg-card p-5"><h2 className="font-serif text-xl text-primary">Progression sur 12 semaines · {selectedProgram.name}</h2>
        {weeks.length ? <div className="mt-5 flex h-44 items-end gap-2" role="img" aria-label="Graphique de réussite hebdomadaire sur les 12 dernières semaines">{Array.from({ length: 12 }, (_, index) => {
          const week = weeks.find((item) => item.bucket === 11 - index);
          const percent = week?.answered ? Math.round(100 * week.correct / week.answered) : 0;
          return <div key={index} className="flex h-full min-w-0 flex-1 flex-col justify-end text-center text-[10px]" title={`S-${11 - index} : ${week?.answered ? `${percent} % sur ${week.answered} réponses` : "aucune réponse"}`}><div className="bg-primary/80" style={{ height: `${percent}%` }} /><span className="mt-1">{index === 11 ? "Act." : `-${11 - index}`}</span></div>;
        })}</div> : <p className="mt-3 text-sm text-muted-foreground">Aucune réponse sur cette période.</p>}
        <p className="mt-2 text-xs text-muted-foreground">Premières réponses corrigées par période de sept jours. Une barre vide signifie aucune donnée ou 0 % ; survolez pour le détail.</p>
      </section>
      <section className="border border-border bg-card p-5"><h2 className="font-serif text-xl text-primary">Moyenne des tests · {selectedProgram.name}</h2>
        <p className="mt-2 text-sm text-muted-foreground">Moyenne brute des premières réponses par test terminé et par domaine. Le barème des tests globaux reste à définir.</p>
        {tests.length ? <ul className="mt-3 space-y-2 text-sm">{tests.map((item) => <li key={item.domain}>{selectedProgram.slug === "psychometriques" ? item.domain === "QUANTITATIVE" ? "Réflexion quantitative" : "Réflexion verbale" : selectedProgram.name} : {item.average} % sur {item.tests} test{item.tests > 1 ? "s" : ""}</li>)}</ul> : <p className="mt-3 text-sm text-muted-foreground">Aucun test terminé avec réponses corrigées.</p>}
      </section>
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
