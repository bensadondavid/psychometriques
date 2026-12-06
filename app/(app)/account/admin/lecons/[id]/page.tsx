// Chaque lecture vérifie le rôle actuel de l'administrateur avant de charger
// le texte, y compris lorsqu'une URL d'édition est ouverte directement.
import "katex/dist/katex.min.css";
import "../../../lecons/nombres/lesson.css";

import Link from "next/link";
import { notFound, redirect } from "next/navigation";

import { getCurrentSession } from "@/lib/auth/get-current-session";
import { isActiveAdmin } from "@/lib/auth/is-active-admin";
import { quantitativeLessons } from "@/lib/content/quantitative-lessons";
import { prisma } from "@/lib/database/prisma";
import { LessonEditor } from "./lesson-editor";

const messages: Record<string, string> = {
  publiee: "La nouvelle version est publiée.",
  brouillon: "Brouillon enregistré.",
  identique: "Aucun changement à enregistrer.",
  modifiee: "Cette leçon a été modifiée dans un autre onglet. Rechargez la page avant de réessayer.",
  fiche: "La fiche de révision est liée à un PDF séparé. Conservez cette section et le titre principal inchangés pour cette édition.",
  cours: "Publiez d’abord le cours et le programme de cette leçon.",
  saisie: "Vérifiez le texte et réessayez.",
  indisponible: "Cette leçon n’est pas modifiable ici.",
  serveur: "L’enregistrement a échoué. Réessayez plus tard.",
};

export const metadata = { title: "Modifier une leçon | Administration" };

export default async function AdminLessonPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ etat?: string }>;
}) {
  const session = await getCurrentSession();
  if (!session) redirect("/sign-in");
  if (!(await isActiveAdmin(session.user.id))) redirect("/account/home");

  const { id } = await params;
  if (!id || id.length > 100) notFound();
  const [lesson, query] = await Promise.all([
    prisma.lesson.findUnique({
      where: { id },
      select: {
        id: true, slug: true, title: true, content: true,
        status: true, contentVersion: true, updatedAt: true,
        course: { select: { name: true, program: { select: { name: true } } } },
      },
    }),
    searchParams,
  ]);
  if (!lesson || (lesson.status !== "DRAFT" && lesson.status !== "PUBLISHED")) notFound();

  const quantitative = quantitativeLessons.find((source) => source.slug === lesson.slug);
  const assetBasePath = quantitative && Number(quantitative.number) >= 16
    ? `/account/lecons/${lesson.slug}/schema`
    : undefined;
  const message = typeof query.etat === "string" ? messages[query.etat] : undefined;

  return (
    <main className="mx-auto max-w-6xl space-y-6 px-4 py-10 sm:px-6">
      <Link href="/account/admin/lecons" className="text-sm text-primary underline underline-offset-4">← Toutes les leçons</Link>
      <header>
        <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">{lesson.course.program.name} · {lesson.course.name}</p>
        <h1 className="mt-2 font-serif text-4xl text-primary">{lesson.title}</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          {lesson.status === "PUBLISHED" ? "Publiée" : "Brouillon"} · version {lesson.contentVersion}
        </p>
      </header>
      {message && <p role={query.etat === "publiee" || query.etat === "brouillon" ? "status" : "alert"} className="rounded border border-border bg-card p-4 text-sm">{message}</p>}
      <LessonEditor
        key={`${lesson.id}:${lesson.updatedAt.toISOString()}`}
        id={lesson.id}
        title={lesson.title}
        content={lesson.content ?? ""}
        revision={lesson.updatedAt.toISOString()}
        version={lesson.contentVersion}
        status={lesson.status}
        assetBasePath={assetBasePath}
      />
    </main>
  );
}
