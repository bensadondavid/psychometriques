import { readFile } from "node:fs/promises";
import path from "node:path";
import { auth } from "@/lib/auth/auth";
import { getProgramAuthorization } from "@/lib/auth/has-program-access";
import { getQuantitativeLesson, quantitativeLessons } from "@/lib/content/quantitative-lessons";
import { isLessonV45 } from "@/lib/content/lesson-v45";

export async function GET(request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const source = quantitativeLessons.find(item => item.slug === slug);
  if (!source) return new Response("Guide indisponible.", { status: 404 });
  const session = await auth.api.getSession({ headers: request.headers });
  if (!session) return new Response("Connexion requise.", { status: 401 });
  const authorization = await getProgramAuthorization(session.user.id, "psychometriques");
  if (!authorization.allowed) return new Response("Accès requis.", { status: 403 });
  const lesson = await getQuantitativeLesson(source.sourceId, authorization.isAdmin);
  if (!isLessonV45(lesson?.content)) return new Response("Guide indisponible.", { status: 404 });
  const file = await readFile(path.join(process.cwd(), "content/lessons/assets/apprendre-a-apprendre-psychometriques-v45.pdf"));
  return new Response(new Uint8Array(file), { headers: {
    "Content-Type": "application/pdf",
    "Content-Disposition": 'attachment; filename="apprendre-a-apprendre-psychometriques.pdf"',
    "Cache-Control": "private, no-store, max-age=0",
    "X-Content-Type-Options": "nosniff",
  } });
}
