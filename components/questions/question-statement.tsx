import type { ReactNode } from "react";

type DataBlock =
  | { kind: "table"; caption?: string; headers: string[]; rows: string[][] }
  | { kind: "list"; caption: string; rows: [string, string][] };

// Snapshots contain the original text. Only interpret a complete data block,
// so prose, absolute values and incomplete imports keep their original renderer.
export function parseQuestionData(
  statement: string,
): (DataBlock & { prompt: string }) | null {
  if (!statement.includes("\n")) return null;
  const lines = statement.trim().split(/\r?\n/).map((line) => line.trim());
  const prompt = lines.pop();
  if (!prompt?.endsWith("?") || lines.some((line) => !line)) return null;

  if (lines.some((line) => line.includes("|"))) {
    const caption = lines[0].includes("|") ? undefined : lines.shift();
    if (lines.length < 3) return null;
    const [headers, ...rows] = lines.map((line) =>
      line.split("|").map((cell) => cell.trim()),
    );
    if (
      headers.length < 2 ||
      headers.some((cell) => !cell) ||
      rows.some((row) => row.length !== headers.length || row.some((cell) => !cell))
    ) return null;
    return { kind: "table", caption, headers, rows, prompt };
  }

  const caption = lines.shift();
  if (!caption?.endsWith(":") || lines.length < 2) return null;
  const rows: [string, string][] = [];
  for (const line of lines) {
    const [label, value, extra] = line.split(":").map((part) => part.trim());
    if (!label || !value || extra !== undefined) return null;
    rows.push([label, value]);
  }
  return { kind: "list", caption, rows, prompt };
}

type Props = {
  statement: string;
  language: string;
  className: string;
  as?: "h2" | "h3" | "p";
  children?: ReactNode;
};

export function QuestionStatement({
  statement, language, className, as: Prompt = "p", children,
}: Props) {
  const block = language === "fr" ? parseQuestionData(statement) : null;
  const direction = language.startsWith("he") ? "rtl" : undefined;
  if (!block) {
    return children ?? (
      <Prompt className={className} lang={language} dir={direction}>
        {statement}
      </Prompt>
    );
  }

  return (
    <div lang={language} className={`${className} min-w-0 [overflow-wrap:anywhere]`}>
      <div className="max-w-xl whitespace-normal text-base leading-6 font-normal tabular-nums">
        {block.caption && (
          <p className="mb-2 font-semibold">{block.caption}</p>
        )}
        {block.kind === "table" ? (
          <div
            className="overflow-x-auto rounded-md border border-border focus-visible:outline-2 focus-visible:outline-ring"
            role="region"
            aria-label={block.caption ?? "Données de la question"}
            tabIndex={0}
          >
            <table className="w-full border-collapse text-center text-sm leading-5 wrap-normal sm:text-base">
              <caption className="sr-only">{block.caption ?? "Données de la question"}</caption>
              <thead className="bg-primary text-primary-foreground">
                <tr>
                  {block.headers.map((text, i) => (
                    <th key={i} scope="col" className="px-1.5 py-2.5 font-semibold first:text-left sm:px-4">
                      {text}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map(([label, ...cells], i) => (
                  <tr key={i} className="border-t border-border even:bg-muted/60">
                    <th scope="row" className="px-1.5 py-2.5 text-left font-medium sm:px-4">
                      {label}
                    </th>
                    {cells.map((text, j) => (
                      <td key={j} className="px-1.5 py-2.5 whitespace-nowrap sm:px-4">{text}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <dl className="divide-y divide-border rounded-md border border-border bg-muted/40">
            {block.rows.map(([label, value], i) => (
              <div key={i} className="flex items-baseline justify-between gap-3 px-3 py-2.5 sm:px-4">
                <dt>{label}</dt>
                <dd className="max-w-3/5 text-right font-semibold">{value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
      <Prompt className="mt-4">{block.prompt}</Prompt>
    </div>
  );
}
