import { prisma } from "@/lib/database/prisma";
import { getPublishedLesson, getPublishedLessons } from "./published-lesson-cache";

export const yaelnetLessons = [
  {
    sourceId: "yael-structure-phrase",
    slug: "yaelnet-structure-phrase",
    number: "01",
    file: "01-structure-phrase.md",
    description: "Retrouver le sujet, le prédicat, l'objet et les précisions.",
  },
  {
    sourceId: "yael-accords",
    slug: "yaelnet-accords-genre-nombre",
    number: "02",
    file: "02-accords-genre-nombre.md",
    description: "Suivre le genre, le nombre et les accords dans la phrase.",
  },
  {
    sourceId: "yael-temps-binyanim",
    slug: "yaelnet-temps-binyanim",
    number: "03",
    file: "03-temps-binyanim.md",
    description: "Reconnaître le temps, la personne et les rôles du verbe.",
  },
  {
    sourceId: "yael-prepositions",
    slug: "yaelnet-prepositions-constructions",
    number: "04",
    file: "04-prepositions-constructions.md",
    description: "Lire les prépositions avec la construction du verbe.",
  },
  {
    sourceId: "yael-pronoms-suffixes",
    slug: "yaelnet-pronoms-suffixes",
    number: "05",
    file: "05-pronoms-suffixes.md",
    description: "Retrouver les référents des pronoms et des suffixes.",
  },
  {
    sourceId: "yael-definition-smikhout",
    slug: "yaelnet-definition-smikhout",
    number: "06",
    file: "06-definition-smikhout.md",
    description: "Comprendre les liens et les accords dans les groupes de noms.",
  },
  {
    sourceId: "yael-negations-quantites",
    slug: "yaelnet-negations-quantites",
    number: "07",
    file: "07-negations-quantites.md",
    description: "Conserver la portée des négations et des quantités.",
  },
  {
    sourceId: "yael-vocabulaire-contexte",
    slug: "yaelnet-vocabulaire-contexte",
    number: "08",
    file: "08-vocabulaire-contexte.md",
    description: "Déduire le sens d'un mot à partir de la phrase.",
  },
  {
    sourceId: "yael-racines-familles",
    slug: "yaelnet-racines-familles",
    number: "09",
    file: "09-racines-familles.md",
    description: "Reconnaître une famille de mots sans ignorer le contexte.",
  },
  {
    sourceId: "yael-connecteurs",
    slug: "yaelnet-connecteurs-logiques",
    number: "10",
    file: "10-connecteurs-logiques.md",
    description: "Distinguer cause, but, concession et condition.",
  },
  {
    sourceId: "yael-phrases-methode",
    slug: "yaelnet-phrases-a-completer-methode",
    number: "11",
    file: "11-phrases-a-completer-methode.md",
    description: "Anticiper le sens avant de comparer les réponses.",
  },
  {
    sourceId: "yael-reformulations-transformations",
    slug: "yaelnet-reformulations-transformations",
    number: "12",
    file: "12-reformulations-transformations.md",
    description: "Conserver les rôles et le résultat malgré un changement de forme.",
  },
  {
    sourceId: "yael-reformulations-cause",
    slug: "yaelnet-reformulations-cause-chronologie",
    number: "13",
    file: "13-reformulations-cause-chronologie.md",
    description: "Préserver la cause, le but et l'ordre temporel.",
  },
  {
    sourceId: "yael-reformulations-conditions",
    slug: "yaelnet-reformulations-conditions-concessions",
    number: "14",
    file: "14-reformulations-conditions-concessions.md",
    description: "Distinguer condition nécessaire et obstacle hypothétique.",
  },
  {
    sourceId: "yael-reformulations-comparaisons",
    slug: "yaelnet-reformulations-comparaisons-certitude",
    number: "15",
    file: "15-reformulations-comparaisons-certitude.md",
    description: "Garder classement, quantité, groupe et certitude.",
  },
  {
    sourceId: "yael-textes-structure",
    slug: "yaelnet-textes-structure-idee-intention",
    number: "16",
    file: "16-textes-structure-idee-intention.md",
    description: "Construire une carte de lecture et identifier le message.",
  },
  {
    sourceId: "yael-textes-informations",
    slug: "yaelnet-textes-informations-explicites",
    number: "17",
    file: "17-textes-informations-explicites.md",
    description: "Localiser une preuve et préserver ses conditions.",
  },
  {
    sourceId: "yael-textes-deductions",
    slug: "yaelnet-textes-deductions",
    number: "18",
    file: "18-textes-deductions.md",
    description: "Déduire sans élargir la conclusion au-delà des indices.",
  },
  {
    sourceId: "yael-textes-referents",
    slug: "yaelnet-textes-vocabulaire-referents",
    number: "19",
    file: "19-textes-vocabulaire-referents.md",
    description: "Retrouver le sens local et les référents d'un texte.",
  },
  {
    sourceId: "yael-redaction-sujet",
    slug: "yaelnet-redaction-comprendre-sujet",
    number: "20",
    file: "20-redaction-comprendre-sujet.md",
    description: "Analyser la consigne et défendre une position pertinente.",
  },
  {
    sourceId: "yael-redaction-plan",
    slug: "yaelnet-redaction-plan-structure",
    number: "21",
    file: "21-redaction-plan-structure.md",
    description: "Préparer un plan, ouvrir le texte et conclure avec cohérence.",
  },
  {
    sourceId: "yael-redaction-arguments",
    slug: "yaelnet-redaction-arguments-exemples",
    number: "22",
    file: "22-redaction-arguments-exemples.md",
    description: "Expliquer un argument et l'illustrer sans exagérer.",
  },
  {
    sourceId: "yael-redaction-cohesion",
    slug: "yaelnet-redaction-cohesion-registre",
    number: "23",
    file: "23-redaction-cohesion-registre.md",
    description: "Relier les idées et choisir un hébreu écrit clair.",
  },
  {
    sourceId: "yael-redaction-relecture",
    slug: "yaelnet-redaction-relecture-correction",
    number: "24",
    file: "24-redaction-relecture-correction.md",
    description: "Relire par cibles et corriger sans changer le sens.",
  },
  {
    sourceId: "yael-strategie-entrainement",
    slug: "yaelnet-strategie-entrainement-mixte",
    number: "25",
    file: "25-strategie-entrainement-mixte.md",
    description: "Choisir la méthode, s'entraîner et planifier une reprise ciblée.",
  },
] as const;

export async function getYaelnetLesson(
  sourceId: string,
  includeUnpublished = false,
) {
  if (!yaelnetLessons.some((lesson) => lesson.sourceId === sourceId))
    return null;
  if (!includeUnpublished)
    return getPublishedLesson(sourceId, {
      programSlug: "yaelnet",
      courseSlug: "hebreu",
    });
  return prisma.lesson.findFirst({
    where: {
      sourceId,
      ...(!includeUnpublished ? { status: "PUBLISHED" as const } : {}),
      course: {
        slug: "hebreu",
        ...(!includeUnpublished ? { status: "PUBLISHED" as const } : {}),
        program: {
          slug: "yaelnet",
          ...(!includeUnpublished ? { status: "PUBLISHED" as const } : {}),
        },
      },
    },
    select: { id: true, title: true, content: true },
  });
}

export async function getYaelnetLessons(includeUnpublished = false) {
  if (!includeUnpublished)
    return getPublishedLessons(
      yaelnetLessons.map((lesson) => lesson.sourceId),
      { programSlug: "yaelnet", courseSlug: "hebreu" },
    );
  return prisma.lesson.findMany({
    where: {
      sourceId: { in: yaelnetLessons.map((lesson) => lesson.sourceId) },
      ...(!includeUnpublished ? { status: "PUBLISHED" as const } : {}),
      course: {
        slug: "hebreu",
        ...(!includeUnpublished ? { status: "PUBLISHED" as const } : {}),
        program: {
          slug: "yaelnet",
          ...(!includeUnpublished ? { status: "PUBLISHED" as const } : {}),
        },
      },
    },
    select: { id: true, sourceId: true, title: true, content: true },
  });
}
