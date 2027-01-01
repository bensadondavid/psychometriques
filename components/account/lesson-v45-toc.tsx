"use client";

import { useEffect, useState } from "react";

export type LessonTocEntry = { id: string; title: string };

export function LessonV45Toc({ entries }: { entries: LessonTocEntry[] }) {
  const [active, setActive] = useState<string | undefined>(entries[0]?.id);
  const [expanded, setExpanded] = useState(false);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const threshold = Math.min(180, Math.max(96, window.innerHeight * 0.23));
        let current: string | undefined = entries[0]?.id;
        for (const item of entries) {
          if ((document.getElementById(item.id)?.getBoundingClientRect().top ?? Infinity) <= threshold) current = item.id;
        }
        if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) current = entries.at(-1)?.id;
        setActive(current);
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    window.addEventListener("hashchange", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      window.removeEventListener("hashchange", update);
    };
  }, [entries]);
  return (
    <aside className="v45-toc" aria-label="Sommaire de la leçon">
      <h2 className="v45-toc-heading">Sommaire</h2>
      <button type="button" className="v45-mobile-toc" onClick={() => setExpanded(!expanded)} aria-expanded={expanded}>
        Sommaire {expanded ? "−" : "+"}
      </button>
      <nav className={expanded ? "v45-toc-open" : ""}>
        {entries.map((entry) => (
          <a key={entry.id} href={`#${entry.id}`} aria-current={active === entry.id ? "location" : undefined}
            onClick={() => { setActive(entry.id); setExpanded(false); }}>
            {entry.title}
          </a>
        ))}
      </nav>
    </aside>
  );
}
