// Lecteur d'une tentative : la projection de question masque toute solution avant
// le moment autorisé. La tentative et ses réponses restent lues côté serveur.
import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import { getCurrentSession } from "@/lib/auth/get-current-session";
import { prisma } from "@/lib/database/prisma";
import { getOwnedExerciseAttempt } from "@/lib/training/attempt";
import { publicTrainingQuestion } from "@/lib/training/snapshot";
import { recommendNextExercise } from "@/lib/training/personalized";
import { AnswerForm } from "@/components/training/answer-form";
import { QuestionStatement } from "@/components/questions/question-statement";
import { ExamTimer } from "@/components/training/exam-timer";
import {
  finishExerciseAction,
  showExerciseHintAction,
  startExerciseAction,
} from "../actions";
import { randomUUID } from "node:crypto";

export default async function ExerciseAttemptPage({
  params,
  searchParams,
}: {
  params: Promise<{ attemptId: string }>;
  searchParams: Promise<{ position?: string; erreur?: string }>;
}) {
  const session = await getCurrentSession();
  if (!session) redirect("/sign-in");
  const [{ attemptId }, query] = await Promise.all([params, searchParams]);
  const attempt = await getOwnedExerciseAttempt(session.user.id, attemptId);
  if (!attempt) notFound();

  const completed = attempt.status === "COMPLETED";
  const firstPending = attempt.questions.findIndex(
    (item) => !item.answers.some((answer) => answer.number === 1),
  );
  const requested = Number(query.position);
  const currentIndex =
    Number.isInteger(requested) &&
    requested >= 1 &&
    requested <= attempt.questions.length
      ? requested - 1
      : firstPending >= 0
        ? firstPending
        : 0;
  const item = attempt.questions[currentIndex];
  const question = publicTrainingQuestion(item.parsed);
  // Isolate Hebrew punctuation from the French label and grading suffix.
  const renderAnswer = (text: string | undefined) =>
    question.language.startsWith("he") && text ? (
      <bdi lang={question.language} dir="rtl">{text}</bdi>
    ) : (
      text
    );
  const first = item.answers.find((answer) => answer.number === 1);
  const second = item.answers.find((answer) => answer.number === 2);
  const reveal = completed || (attempt.mode === "LEARNING" && !!first);
  const competencyIds = [
    ...new Set(
      attempt.questions.flatMap((entry) => entry.parsed.competencyIds),
    ),
  ];
  const [recommendation, competencyStats] = completed
    ? await Promise.all([
        recommendNextExercise(session.user.id, attempt.program.slug),
        competencyIds.length
          ? prisma.competencyProgress.findMany({
              where: {
                userId: session.user.id,
                competencyId: { in: competencyIds },
              },
              select: {
                firstAttempts: true,
                firstCorrect: true,
                helpedQuestions: true,
                recentQuestionIds: true,
                competency: {
                  select: {
                    id: true,
                    title: true,
                    lessons: {
                      where: { lesson: { status: "PUBLISHED" } },
                      take: 1,
                      select: {
                        anchor: true,
                        lesson: { select: { title: true, slug: true } },
                      },
                    },
                  },
                },
              },
              take: 20,
            })
          : Promise.resolve([]),
      ])
    : [null, []];
  const nextKey = recommendation ? randomUUID() : "";
  const expired =
    attempt.mode === "EXAM" &&
    !!attempt.deadlineAt &&
    attempt.deadlineAt <= new Date();
  const firstOptionId = (first?.value as { optionId?: string } | undefined)
    ?.optionId;
  const secondOptionId = (second?.value as { optionId?: string } | undefined)
    ?.optionId;
  const shownHints = item.parsed.hints.filter((hint) =>
    item.helps.some(
      (help) => help.kind === "HINT" && help.referenceId === hint.id,
    ),
  );

  return (
    <main className="mx-auto max-w-4xl space-y-6 px-4 py-10 sm:px-6">
      <Link
        href={`/account/exercices?programme=${attempt.program.slug}`}
        className="text-sm underline"
      >
        ← Exercices {attempt.program.name}
      </Link>
      <header className="border border-border bg-card p-6">
        <p className="text-xs uppercase tracking-widest text-muted-foreground">
          {attempt.mode === "EXAM" ? "Mode test" : "Mode apprentissage"} ·{" "}
          {attempt.questions.length} questions
        </p>
        <h1 className="mt-2 font-serif text-3xl text-primary">
          {attempt.exercise?.title ?? "Séance personnalisée"}
        </h1>
        {(attempt.exercise?.objective || attempt.selectionReason) && (
          <p className="mt-3 text-sm text-muted-foreground">
            {attempt.selectionReason ?? attempt.exercise?.objective}
          </p>
        )}
        {!completed && attempt.mode === "EXAM" && attempt.deadlineAt && (
          <ExamTimer deadline={attempt.deadlineAt.toISOString()} />
        )}
        <p className="mt-3 text-sm">
          {completed
            ? "Série terminée"
            : `${attempt.questions.filter((entry) => entry.answers.some((answer) => answer.number === 1)).length} réponses sur ${attempt.questions.length}`}
        </p>
      </header>
      {query.erreur && (
        <p role="alert" className="border border-red-300 p-3 text-sm">
          La dernière action n’a pas pu être enregistrée. Réessaie.
        </p>
      )}

      {completed && attempt.result && (
        <section className="border border-border bg-card p-6">
          <h2 className="font-serif text-2xl">Bilan</h2>
          <p className="mt-2">
            {attempt.result.firstCorrect} bonnes réponses au premier essai sur{" "}
            {attempt.questions.length} ({Number(attempt.result.rawPercent)} %) ·{" "}
            {attempt.result.firstAnswered} réponses enregistrées.
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            Ce taux décrit cette série ; il ne suffit pas à déclarer une
            compétence maîtrisée.
          </p>
          {competencyStats.length > 0 && (
            <div className="mt-5 space-y-3 border-t border-border pt-4">
              <h3 className="font-semibold">Par compétence · estimations</h3>
              {competencyStats.map((stat) => {
                const enough =
                  stat.firstAttempts >= 5 && stat.recentQuestionIds.length >= 4;
                const difficult =
                  enough && stat.firstCorrect / stat.firstAttempts < 0.6;
                const lessonLink =
                  attempt.program.slug === "psychometriques"
                    ? stat.competency.lessons[0]
                    : null;
                const lesson = lessonLink?.lesson;
                return (
                  <div
                    key={stat.competency.id}
                    className="border border-border p-3 text-sm"
                  >
                    <h4 className="font-semibold">{stat.competency.title}</h4>
                    <p>
                      {stat.firstCorrect} réussites initiales sur{" "}
                      {stat.firstAttempts} réponses ·{" "}
                      {stat.recentQuestionIds.length} questions distinctes
                      récentes · {stat.helpedQuestions} aides
                    </p>
                    <p className="text-muted-foreground">
                      {!enough
                        ? "Données encore insuffisantes : poursuivre l’entraînement."
                        : difficult
                          ? "Difficulté possible sur plusieurs questions : revoir la notion puis refaire une série ciblée."
                          : "Résultats encourageants : poursuivre la progression et réviser plus tard."}
                    </p>
                    {difficult && lesson && (
                      <Link
                        href={`/account/lecons/${lesson.slug}${lessonLink?.anchor ? `#${encodeURIComponent(lessonLink.anchor)}` : ""}`}
                        className="underline"
                      >
                        Revoir {lesson.title}
                      </Link>
                    )}
                  </div>
                );
              })}
            </div>
          )}
          {recommendation && (
            <div className="mt-5 border-t border-border pt-4">
              <h3 className="font-semibold">Prochaine séance conseillée</h3>
              <p>
                {recommendation.objective} · environ{" "}
                {recommendation.targetMinutes} min
              </p>
              <p className="text-sm text-muted-foreground">
                {recommendation.reason}
              </p>
              <form
                action={startExerciseAction}
                className="mt-3 flex items-center gap-3"
              >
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
                <input type="hidden" name="key" value={nextKey} />
                <input type="hidden" name="recommended" value="1" />
                <input
                  type="hidden"
                  name="programSlug"
                  value={attempt.program.slug}
                />
                <input type="hidden" name="mode" value="LEARNING" />
                <button className="bg-primary px-4 py-2 text-sm text-primary-foreground">
                  Lancer cette séance
                </button>
              </form>
            </div>
          )}
        </section>
      )}

      <nav aria-label="Questions" className="flex flex-wrap gap-2">
        {attempt.questions.map((entry) => (
          <Link
            key={entry.id}
            href={`?position=${entry.position}`}
            className={`border px-3 py-2 text-sm ${entry.position === item.position ? "border-primary font-semibold" : "border-border"}`}
          >
            {entry.position}
            {entry.answers.length ? " ✓" : ""}
          </Link>
        ))}
      </nav>

      <section className="border border-border bg-card px-3 py-6 sm:px-6">
        <p className="text-sm text-muted-foreground">
          Question {item.position} / {attempt.questions.length} ·{" "}
          {question.chapter}
        </p>
        {question.passage && (
          <div
            className="mt-5 border-l-2 border-primary pl-4"
            lang={question.passage.language}
            dir={question.passage.language.startsWith("he") ? "rtl" : undefined}
          >
            {question.passage.title && (
              <h2 className="font-semibold">{question.passage.title}</h2>
            )}
            <ReactMarkdown>{question.passage.text}</ReactMarkdown>
          </div>
        )}
        {question.figure && (
          // SVG figé dans la tentative : pas de ressource distante à optimiser.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            className="mt-5 h-auto max-h-80 max-w-full rounded-md bg-white object-contain"
            src={`data:image/svg+xml,${encodeURIComponent(question.figure.svg)}`}
            alt={question.figure.alt}
          />
        )}
        <QuestionStatement
          statement={question.statement}
          language={question.language}
          className="mt-5"
        >
          <div className="prose mt-5 max-w-none" lang={question.language} dir={question.language.startsWith("he") ? "rtl" : undefined}>
            <ReactMarkdown>{question.statement}</ReactMarkdown>
          </div>
        </QuestionStatement>
        {!first && !completed && !expired && (
          <>
            {attempt.mode === "LEARNING" && item.parsed.hints.length > 0 && (
              <div className="mt-5">
                {shownHints.map((hint) => (
                  <p
                    key={hint.id}
                    className="border-l-2 border-amber-500 pl-3 text-sm"
                  >
                    Indice : {hint.content}
                  </p>
                ))}
                {item.parsed.hints
                  .filter((hint) => !shownHints.includes(hint))
                  .slice(0, 1)
                  .map((hint) => (
                    <form key={hint.id} action={showExerciseHintAction}>
                      <input
                        type="hidden"
                        name="attemptId"
                        value={attempt.id}
                      />
                      <input type="hidden" name="questionId" value={item.id} />
                      <input
                        type="hidden"
                        name="position"
                        value={item.position}
                      />
                      <input type="hidden" name="hintId" value={hint.id} />
                      <button className="mt-3 text-sm underline">
                        Afficher un indice
                      </button>
                    </form>
                  ))}
              </div>
            )}
            <AnswerForm
              attemptId={attempt.id}
              questionId={item.id}
              position={item.position}
              number={1}
              language={question.language}
              options={question.options}
            />
          </>
        )}
        {first && (
          <p className="mt-5 text-sm">
            Réponse initiale :{" "}
            {renderAnswer(
              question.options.find((option) => option.id === firstOptionId)?.text,
            ) ?? "Réponse enregistrée"}
            {reveal && ` — ${first.isCorrect ? "correcte" : "incorrecte"}`}
          </p>
        )}
        {second && (
          <p className="mt-2 text-sm">
            Deuxième essai :{" "}
            {renderAnswer(
              question.options.find((option) => option.id === secondOptionId)?.text,
            )}{" "}
            — {second.isCorrect ? "correct" : "incorrect"}
          </p>
        )}
        {reveal && (
          <div className="mt-5 border-t border-border pt-4">
            <h3 className="font-semibold">Correction</h3>
            <p className="mt-2">
              Bonne réponse :{" "}
              {renderAnswer(
                item.parsed.options.find((option) => option.isCorrect)?.text,
              )}
            </p>
            <div className="wrap-anywhere prose mt-2 max-w-none">
              <ReactMarkdown>{item.parsed.explanation}</ReactMarkdown>
            </div>
          </div>
        )}
        {first &&
          !first.isCorrect &&
          !second &&
          !completed &&
          attempt.mode === "LEARNING" && (
            <AnswerForm
              attemptId={attempt.id}
              questionId={item.id}
              position={item.position}
              number={2}
              language={question.language}
              options={question.options}
            />
          )}
      </section>
      {!completed &&
        (firstPending < 0 || expired || attempt.mode === "EXAM") && (
          <form action={finishExerciseAction}>
            <input type="hidden" name="attemptId" value={attempt.id} />
            <button className="bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground">
              Terminer et voir le bilan
            </button>
          </form>
        )}
      {!completed && !expired && firstPending >= 0 && first && (
        <Link
          href={`?position=${firstPending + 1}`}
          className="inline-block bg-primary px-5 py-3 text-sm text-primary-foreground"
        >
          Continuer
        </Link>
      )}
    </main>
  );
}
