"use client";

// L'aperçu utilise le même rendu Markdown que la page élève. L'édition reste
// locale jusqu'à l'envoi explicite du formulaire par un administrateur.
import { useRef, useState } from "react";

import { LessonMarkdown } from "@/components/account/lesson-markdown";
import { parseLessonMarkdown } from "@/lib/content/lesson-markdown-parser";
import { saveLessonContent } from "../actions";

type EditorProps = {
  id: string;
  title: string;
  content: string;
  revision: string;
  version: number;
  status: "DRAFT" | "PUBLISHED";
  assetBasePath?: string;
};

const inserts = [
  { label: "Titre de section", before: "\n## ", after: "\n", placeholder: "Titre" },
  { label: "Sous-titre", before: "\n### ", after: "\n", placeholder: "Sous-titre" },
  { label: "Gras", before: "**", after: "**", placeholder: "texte" },
  { label: "Italique", before: "*", after: "*", placeholder: "texte" },
  { label: "Liste", before: "\n- ", after: "\n", placeholder: "élément" },
  { label: "Lien", before: "[", after: "](https://example.com)", placeholder: "libellé" },
  { label: "Formule", before: "$", after: "$", placeholder: "x^2" },
  { label: "Tableau", before: "\n| Colonne 1 | Colonne 2 |\n| --- | --- |\n| Valeur 1 | Valeur 2 |\n", after: "", placeholder: "" },
] as const;

export function LessonEditor({ id, title, content: initialContent, revision, version, status, assetBasePath }: EditorProps) {
  const [content, setContent] = useState(initialContent);
  const [previewContent, setPreviewContent] = useState<string | null>(null);
  const textarea = useRef<HTMLTextAreaElement>(null);
  const previewIsCurrent = previewContent !== null && previewContent === content;
  const preview = previewContent === null ? null : parseLessonMarkdown(previewContent);

  function insert(before: string, after: string, placeholder: string) {
    const field = textarea.current;
    if (!field) return;
    const start = field.selectionStart;
    const end = field.selectionEnd;
    const selected = content.slice(start, end) || placeholder;
    const next = `${content.slice(0, start)}${before}${selected}${after}${content.slice(end)}`;
    setContent(next);
    setPreviewContent(null);
    requestAnimationFrame(() => {
      field.focus();
      field.setSelectionRange(start + before.length, start + before.length + selected.length);
    });
  }

  return (
    <form action={saveLessonContent} className="space-y-6">
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="revision" value={revision} />
      <input type="hidden" name="version" value={version} />
      <div className="rounded-md border border-border bg-card p-4 sm:p-6">
        <div className="flex flex-wrap gap-2" aria-label="Outils de mise en forme">
          {inserts.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => insert(item.before, item.after, item.placeholder)}
              className="rounded border border-border px-3 py-1.5 text-sm hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              {item.label}
            </button>
          ))}
        </div>
        <label htmlFor="lesson-content" className="mt-5 block text-sm font-semibold">
          Contenu Markdown
        </label>
        <p className="mt-1 text-sm text-muted-foreground">
          Le titre principal et la section « Votre fiche de révision » restent inchangés : le PDF correspondant est généré séparément.
        </p>
        <textarea
          ref={textarea}
          id="lesson-content"
          name="content"
          required
          maxLength={250_000}
          value={content}
          onChange={(event) => { setContent(event.target.value); setPreviewContent(null); }}
          rows={26}
          className="mt-4 w-full rounded-md border border-border bg-background p-4 font-mono text-sm leading-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        />
        <p className="mt-1 text-right text-xs text-muted-foreground">{content.length.toLocaleString("fr-FR")} caractères</p>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setPreviewContent(content)}
            className="rounded bg-secondary px-5 py-2.5 text-sm font-semibold text-secondary-foreground hover:bg-secondary/80"
          >
            Actualiser l’aperçu
          </button>
          {status === "DRAFT" && (
            <button
              type="submit"
              name="intent"
              value="draft"
              className="rounded border border-border px-5 py-2.5 text-sm font-semibold hover:bg-muted"
            >
              Enregistrer le brouillon
            </button>
          )}
          <button
            type="submit"
            name="intent"
            value="publish"
            disabled={!previewIsCurrent || content === initialContent && status === "PUBLISHED"}
            className="rounded bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {status === "PUBLISHED" ? "Publier la modification" : "Publier la leçon"}
          </button>
        </div>
        <p className="mt-3 text-xs text-muted-foreground" role="status">
          {previewIsCurrent ? "Aperçu à jour : publication possible." : "Actualisez l’aperçu après vos modifications avant de publier."}
        </p>
      </div>
      {preview && (
        <section aria-label="Aperçu de la leçon" className="lesson-page space-y-5">
          <div className="lesson-hero px-6 py-8 text-primary-foreground">
            <p className="text-xs font-semibold uppercase tracking-widest">Aperçu avant publication</p>
            <h2 className="mt-3 font-serif text-3xl">{title}</h2>
          </div>
          {preview.introduction && (
            <div className="lesson-section"><LessonMarkdown markdown={preview.introduction} assetBasePath={assetBasePath} /></div>
          )}
          {preview.sections.map((section) => (
            <div key={section.id} className="lesson-section">
              <h3 className="lesson-section__title">{section.title}</h3>
              <LessonMarkdown markdown={section.markdown} assetBasePath={assetBasePath} />
            </div>
          ))}
        </section>
      )}
    </form>
  );
}
