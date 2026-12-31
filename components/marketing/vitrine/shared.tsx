export const examNames = ["Psychométriques", "AMIRNET", "YAELNET"] as const;
export const examSlugs = ["psychometriques", "amirnet", "yaelnet"] as const;
export const sampleKeys = ["psy", "amir", "yael"] as const;
export type ExamIndex = 0 | 1 | 2;
export const formatNumber = (n: number) => n.toLocaleString("fr-FR");
export const searchKey = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[’']/g, " ");
export function Pills({
  items,
  value,
  onChange,
  label,
}: {
  items: readonly string[];
  value: number;
  onChange: (index: number) => void;
  label: string;
}) {
  return (
    <div role="group" aria-label={label} className="tabsP">
      {items.map((x, i) => (
        <button
          key={x}
          type="button"
          aria-pressed={i === value}
          onClick={() => onChange(i)}
        >
          {x}
        </button>
      ))}
    </div>
  );
}
export const Eyebrow = ({ children }: { children: React.ReactNode }) => (
  <p className="over">{children}</p>
);
