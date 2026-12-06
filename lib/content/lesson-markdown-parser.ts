// Découpe le Markdown éditorial comme le lecteur élève : le premier titre est
// porté par la fiche de leçon en base et les titres de niveau 2 forment ses sections.
export type LessonSection = {
  id: string;
  title: string;
  markdown: string;
};

export function parseLessonMarkdown(source: string) {
  const parts = source.split(/^## /m);
  const introduction =
    parts
      .shift()
      ?.replace(/^# [^\n]+\n/, "")
      .trim() ?? "";
  const sections: LessonSection[] = parts.map((part, index) => {
    const newline = part.indexOf("\n");
    return {
      id: `partie-${index + 1}`,
      title: part.slice(0, newline).trim(),
      markdown: part.slice(newline + 1).trim(),
    };
  });

  return { introduction, sections };
}
