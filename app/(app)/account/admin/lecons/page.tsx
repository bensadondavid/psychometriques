// Catalogue d'édition : seules les métadonnées sont chargées, jamais le corps
// complet des leçons avant l'ouverture de leur fiche.
import Link from "next/link";
import { redirect } from "next/navigation";

import { getCurrentSession } from "@/lib/auth/get-current-session";
import { isActiveAdmin } from "@/lib/auth/is-active-admin";
import { prisma } from "@/lib/database/prisma";

export const metadata = { title: "Leçons | Administration" };

export default async function AdminLessonsPage() {
  const session = await getCurrentSession();
  if (!session) redirect("/sign-in");
  if (!(await isActiveAdmin(session.user.id))) redirect("/account/home");

  const lessons = await prisma.lesson.findMany({
    select: {
      id: true, title: true, status: true, contentVersion: true,
      course: { select: { name: true, program: { select: { name: true } } } },
    },
    orderBy: [{ course: { sortOrder: "asc" } }, { sortOrder: "asc" }],
    take: 250,
  });

  return (
    <main className="mx-auto max-w-5xl space-y-7 px-4 py-10 sm:px-6">
      <header>
        <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Administration</p>
        <h1 className="mt-2 font-serif text-4xl text-primary">Leçons</h1>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          Importez les nouvelles leçons versionnées depuis Git, vérifiez leur aperçu, puis publiez-les. Les anciennes leçons restent modifiables selon leur format.
        </p>
      </header>
      {lessons.length === 0 ? (
        <p className="rounded border border-border p-6 text-muted-foreground">Aucune leçon enregistrée en base.</p>
      ) : (
        <ul className="divide-y divide-border overflow-hidden rounded border border-border bg-card">
          {lessons.map((lesson) => (
            <li key={lesson.id}>
              <Link href={`/account/admin/lecons/${lesson.id}`} className="flex flex-wrap items-center justify-between gap-3 p-4 hover:bg-muted/50 sm:px-6">
                <span>
                  <span className="block font-semibold text-primary">{lesson.title}</span>
                  <span className="mt-1 block text-sm text-muted-foreground">{lesson.course.program.name} · {lesson.course.name}</span>
                </span>
                <span className="text-sm text-muted-foreground">
                  {lesson.status === "PUBLISHED" ? "Publiée" : lesson.status === "DRAFT" ? "Brouillon" : lesson.status} · v{lesson.contentVersion}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
      {lessons.length === 250 && <p className="text-sm text-muted-foreground">Seules les 250 premières leçons sont affichées.</p>}
    </main>
  );
}
