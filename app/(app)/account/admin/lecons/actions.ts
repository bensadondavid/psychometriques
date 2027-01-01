"use server";

// Une publication remplace le contenu visible de façon atomique. Le contrôle
// de version refuse qu'un onglet ancien écrase une correction plus récente.
import * as Sentry from "@sentry/nextjs";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { getCurrentSession } from "@/lib/auth/get-current-session";
import { isActiveAdmin } from "@/lib/auth/is-active-admin";
import { prisma } from "@/lib/database/prisma";
import { isLessonV45 } from "@/lib/content/lesson-v45";
import { importLessonV45Batch, lessonV45Releases } from "@/lib/content/lesson-v45-import";

const base = "/account/admin/lecons";
const maxContentLength = 250_000;

function revisionSheet(content: string) {
  const start = content.search(/^## Votre fiche de révision\s*$/m);
  if (start < 0) return null;
  const rest = content.slice(start);
  const next = rest.slice(3).search(/^## /m);
  return next < 0 ? rest.trim() : rest.slice(0, next + 3).trim();
}

function sourceHeading(content: string) {
  return content.match(/^# .+$/m)?.[0] ?? null;
}

export async function saveLessonContent(form: FormData) {
  const session = await getCurrentSession();
  if (!session) redirect("/sign-in");
  if (!(await isActiveAdmin(session.user.id))) redirect("/account/home");

  const id = form.get("id");
  const revision = form.get("revision");
  const version = Number(form.get("version"));
  const submitted = form.get("content");
  const intent = form.get("intent");
  if (
    typeof id !== "string" || !id || id.length > 100 ||
    typeof revision !== "string" || !Number.isFinite(Date.parse(revision)) ||
    !Number.isSafeInteger(version) || version < 1 ||
    typeof submitted !== "string" || submitted.length > maxContentLength ||
    !submitted.trim() ||
    (intent !== "publish" && intent !== "draft")
  ) redirect(`${base}?erreur=saisie`);

  const destination = `${base}/${id}`;
  const content = submitted.replace(/\r\n?/g, "\n");
  let result = "serveur";
  let slug: string | null = null;
  try {
    const lesson = await prisma.lesson.findUnique({
      where: { id },
      select: {
        slug: true, sourceId: true, title: true, content: true, contentVersion: true,
        updatedAt: true, status: true,
        course: { select: { status: true, program: { select: { status: true } } } },
      },
    });
    if (!lesson || (lesson.status !== "DRAFT" && lesson.status !== "PUBLISHED"))
      result = "indisponible";
    else if (lesson.updatedAt.toISOString() !== revision || lesson.contentVersion !== version)
      result = "modifiee";
    else if (lessonV45Releases.some(item => item.sourceId === lesson.sourceId) || isLessonV45(lesson.content) || isLessonV45(content))
      result = "versionnee";
    else if (lesson.status === "PUBLISHED" && intent === "draft")
      result = "saisie";
    else if (intent === "publish" &&
      (lesson.course.status !== "PUBLISHED" || lesson.course.program.status !== "PUBLISHED"))
      result = "cours";
    else if (lesson.content && (
      revisionSheet(lesson.content.replace(/\r\n?/g, "\n")) !== revisionSheet(content) ||
      sourceHeading(lesson.content) !== sourceHeading(content)
    ))
      result = "fiche";
    else {
      slug = lesson.slug;
      const changed = lesson.content !== content || (intent === "publish" && lesson.status !== "PUBLISHED");
      if (!changed) result = "identique";
      else {
        const updated = await prisma.lesson.updateMany({
          where: { id, updatedAt: lesson.updatedAt, contentVersion: version, status: lesson.status },
          data: {
            content,
            contentVersion: { increment: 1 },
            ...(intent === "publish" ? { status: "PUBLISHED" as const } : {}),
          },
        });
        result = updated.count === 1 ? (intent === "publish" ? "publiee" : "brouillon") : "modifiee";
      }
    }
  } catch {
    // Le contenu et les données de formulaire ne sont pas joints à l'événement.
    Sentry.captureException(new Error("lesson_content_save_failed"));
  }

  if (result === "publiee" && slug) {
    revalidatePath(`/account/lecons/${slug}`);
    revalidatePath("/account/lecons");
    revalidatePath("/account/lecons/quantitatif");
    revalidatePath("/account/lecons/verbal");
    revalidatePath("/account/lecons/amirnet");
    revalidatePath("/account/lecons/yaelnet");
  }
  revalidatePath(base);
  revalidatePath(destination);
  redirect(`${destination}?etat=${result}`);
}


// Import the repository's versioned file, not a second independently editable
// copy. Re-check admin rights and the revision submitted by the admin page.
export async function importVersionedLessonAction(form: FormData) {
  const session = await getCurrentSession();
  if (!session) redirect("/sign-in");
  if (!(await isActiveAdmin(session.user.id))) redirect("/account/home");
  const id = form.get("id");
  const sourceId = form.get("sourceId");
  const revision = form.get("revision");
  const version = Number(form.get("version"));
  const mode = form.get("mode");
  if (typeof id !== "string" || id.length > 100 || typeof sourceId !== "string" ||
      typeof revision !== "string" || !Number.isFinite(Date.parse(revision)) ||
      !Number.isSafeInteger(version) || version < 1 || (mode !== "draft" && mode !== "publish"))
    redirect(`${base}?erreur=saisie`);
  const release = lessonV45Releases.find(item => item.sourceId === sourceId);
  if (!release) redirect(`${base}?erreur=saisie`);
  let result = "import-echec";
  try {
    await importLessonV45Batch([release], mode, { id, version, revision });
    result = mode === "draft" ? "import-brouillon" : "publiee";
  } catch {
    Sentry.captureException(new Error("lesson_versioned_import_failed"));
  }
  revalidatePath(`${base}/${id}`);
  revalidatePath(base);
  revalidatePath(`/account/lecons/${release.slug}`);
  revalidatePath("/account/lecons/quantitatif");
  redirect(`${base}/${id}?etat=${result}`);
}
