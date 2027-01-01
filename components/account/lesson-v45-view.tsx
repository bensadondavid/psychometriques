import "./lesson-v45.css";
import type { ReactNode } from "react";
import { ArrowLeft, Download, Play } from "lucide-react";
import Link from "next/link";
import { LessonMarkdown } from "./lesson-markdown";
import { LessonV45Toc } from "./lesson-v45-toc";
import { LessonV45Quiz } from "./lesson-v45-quiz";
import type { LessonV45, LessonV45Section } from "@/lib/content/lesson-v45";

function ResourceLink({ href, label }: { href: string; label: string }) {
  return <a href={href} className="v45-resource" download type="application/pdf"><Download size={15} aria-hidden="true" />{label}</a>;
}
function CourseSection({ section, assetBasePath, preview }: { section: LessonV45Section; assetBasePath?: string; preview: boolean }) {
  return (
    <section className="v45-chapter" id={section.id}>
      <h2>{section.title}</h2>
      <LessonMarkdown markdown={section.markdown} assetBasePath={assetBasePath} />
      {section.video && preview && <div className="v45-video-slot"><Play size={16} aria-hidden="true" />Vidéo explicative à venir</div>}
    </section>
  );
}

export function LessonV45View({ lesson, slug, practiceActions = {}, preview = false }: {
  lesson: LessonV45;
  slug: string;
  practiceActions?: Record<string, ReactNode>;
  preview?: boolean;
}) {
  const base = `/account/lecons/${slug}`;
  const toc = [
    { id: "definition", title: lesson.sections[0].title },
    { id: "situations", title: "Les situations du chapitre" },
    ...lesson.sections.slice(1).map(({ id, title }) => ({ id, title })),
    { id: "schemas", title: "Schémas récurrents" },
    { id: "verification", title: "Vérification des acquis" },
    { id: "pratique", title: "Exercices par compétence" },
    { id: "fiche", title: "Fiche de révision" },
    { id: "apprendre", title: "Apprendre à apprendre" },
  ];
  const sectionTitles = Object.fromEntries(lesson.sections.map(({ id, title }) => [id, title]));
  const levelCounts = ["Facile", "Intermédiaire", "Difficile"].map((level) => ({ level, count: lesson.quiz.filter(q => q.level === level).length }));
  return (
    <div className="v45-lesson">
      {!preview && <Link href="/account/lecons/quantitatif" className="v45-back"><ArrowLeft size={16} aria-hidden="true" /> Retour au module</Link>}
      <header className="v45-hero">
        <p>Leçon de réflexion quantitative</p>
        <h1>{lesson.title}</h1>
        <p>{lesson.subtitle}</p>
      </header>
      <div className="v45-resources">
        <ResourceLink href={`${base}/guide-pdf`} label="Apprendre à apprendre (PDF)" />
        <ResourceLink href={`${base}/fiche-pdf`} label="Fiche récapitulative (PDF)" />
      </div>
      <div className="v45-layout">
        <LessonV45Toc entries={toc} />
        <article className="v45-article">
          <CourseSection section={lesson.sections[0]} assetBasePath={`${base}/schema`} preview={preview} />
          <section className="v45-chapter" id="situations">
            <h2>Les situations que vous allez apprendre à résoudre</h2>
            <p>Ouvrez une famille pour retrouver les cas traités dans le cours, puis repérez le type de question que vous voulez approfondir.</p>
            <div className="v45-case-list">
              {lesson.skills.map(skill => (
                <details key={skill.slug}><summary>{skill.title}</summary><p>{skill.description} <a href={`#pattern-${skill.slug}`}>Voir les schémas correspondants</a>.</p></details>
              ))}
            </div>
          </section>
          {lesson.sections.slice(1).map(section => <CourseSection key={section.id} section={section} assetBasePath={`${base}/schema`} preview={preview} />)}
          <section className="v45-major" id="schemas">
            <h2>Les schémas à reconnaître le jour de l’examen</h2>
            <p>La formulation change, mais les grands raisonnements reviennent. Repérez les données utiles, choisissez la méthode, puis vérifiez les contraintes.</p>
            <p className="v45-strategy">Identifiez la structure avant de calculer : ce que l’énoncé donne, ce qu’il demande et la relation qui les relie.</p>
            {lesson.skills.map(skill => (
              <div className="v45-pattern-group" id={`pattern-${skill.slug}`} key={skill.slug}>
                <h3>{skill.title}</h3>
                {lesson.patterns.filter(p => p.skill === skill.slug).map((pattern, i) => (
                  <div className="v45-pattern" key={i}>
                    <h4>{pattern.title}</h4>
                    <div className="v45-pattern-columns">
                      <div><h5>Comment l’identifier</h5><p>{pattern.identify}</p><h5>Comment le résoudre</h5><p>{pattern.solve}</p></div>
                      <div className="v45-pattern-example"><h5>Exemple type</h5><p>{pattern.example}</p><p><strong>Erreur à éviter :</strong> {pattern.trap}</p></div>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </section>
          <section className="v45-major" id="verification">
            <h2>À vous de jouer, à votre rythme</h2>
            <p>Pour chaque question, identifiez la propriété et les contraintes avant le calcul. Si la réponse est juste par hasard, essayez la variante sans aide.</p>
            <div className="v45-levels">{levelCounts.map(({ level, count }) => <span key={level}>{count} {level.toLowerCase()}{count > 1 ? "s" : ""}</span>)}</div>
            <LessonV45Quiz questions={lesson.quiz} sectionTitles={sectionTitles} />
          </section>
          <section className="v45-major" id="pratique">
            <h2>Choisissez les exercices qui vous feront progresser</h2>
            <p>{lesson.skills.reduce((sum, s) => sum + s.count, 0).toLocaleString("fr-FR")} questions du chapitre travaillent {lesson.skills.length} compétences. Choisissez celle qui explique votre difficulté plutôt que de relire systématiquement tout le cours.</p>
            <div className="v45-skills">
              {lesson.skills.map(skill => (
                <article key={skill.slug}><h3>{skill.title}</h3><p>{skill.count} questions dans la banque du chapitre.</p>
                  {practiceActions[skill.slug] ?? <span className="v45-muted">{preview ? "Aperçu de l’entraînement ciblé" : "Entraînement temporairement indisponible"}</span>}
                </article>
              ))}
            </div>
          </section>
          <section className="v45-major" id="fiche">
            <h2>La fiche récapitulative</h2>
            <p>Retrouvez les relations, raccourcis et cas limites après avoir compris le chapitre. Elle ne remplace pas la pratique sans aide.</p>
            <ResourceLink href={`${base}/fiche-pdf`} label="Télécharger la fiche récapitulative (PDF)" />
          </section>
          <section className="v45-major" id="apprendre">
            <h2>Apprendre à apprendre avec Psychométriques.fr</h2>
            <p>Comprendre une leçon est la première étape. Pour reconnaître une méthode dans un énoncé nouveau, vous devez aussi savoir vous entraîner, tirer parti de vos erreurs et réviser au bon moment.</p>
            <p>Ce guide commun à toutes les leçons de réflexion quantitative et verbale explique comment organiser votre travail et consolider vos acquis, avec une partie dédiée à chacune des deux matières.</p>
            <ResourceLink href={`${base}/guide-pdf`} label="Télécharger le guide (PDF)" />
          </section>
        </article>
      </div>
    </div>
  );
}
