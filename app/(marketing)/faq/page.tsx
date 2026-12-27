import { groups, Questions } from "@/components/marketing/questions";
import { Intro, Invitation } from "@/components/marketing/sections";
import Link from "next/link";
export const metadata = {
  title: "Questions fréquentes",
  description:
    "Choisir une préparation, comprendre la découverte et les conditions d’accès aux leçons.",
};
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: groups.flatMap((group) =>
    group.items.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  ),
};
export default function FaqPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Intro
        label="FAQ"
        title={
          <>
            Questions <em>fréquentes</em>
          </>
        }
      >
        <nav className="flex flex-wrap justify-center gap-5">
          {groups.map((group) => (
            <Link className="under" key={group.id} href={`#${group.id}`}>
              {group.title}
            </Link>
          ))}
        </nav>
      </Intro>
      <div className="wrap pb-20">
        {groups.map((group) => (
          <section key={group.id} id={group.id} className="split py-9">
            <h2>{group.title}</h2>
            <Questions items={group.items} />
          </section>
        ))}
      </div>
      <Invitation />
    </main>
  );
}
