// Sélection déterministe dans ses règles, aléatoire seulement entre candidats
// équivalents. Les groupes d'un même passage restent indivisibles.
export type TrainingCandidate = {
  id: string;
  chapterId: string;
  passageId: string | null;
  difficulty: number;
  competencyIds: string[];
};

type SelectionInput = {
  candidates: TrainingCandidate[];
  previousQuestionIds: ReadonlySet<string>;
  seenQuestionIds: ReadonlySet<string>;
  missedQuestionIds?: ReadonlySet<string>;
  priorityCompetencyIds: ReadonlySet<string>;
  reviewCompetencyIds: ReadonlySet<string>;
  targetDifficulty?: number;
  count?: number;
  random?: () => number;
};

/** Sélectionne jusqu'à 20 questions, sans doublon ni groupe de passage coupé. */
export function selectTrainingQuestions(
  input: SelectionInput,
): TrainingCandidate[] {
  const count = Math.min(Math.max(input.count ?? 20, 1), 20);
  const random = input.random ?? Math.random;
  const groups = new Map<string, TrainingCandidate[]>();
  for (const candidate of input.candidates) {
    const key = candidate.passageId
      ? `passage:${candidate.passageId}`
      : `question:${candidate.id}`;
    groups.set(key, [...(groups.get(key) ?? []), candidate]);
  }
  const units = [...groups.values()].filter((group) => group.length <= count);
  const fresh = units.filter((group) =>
    group.every((item) => !input.previousQuestionIds.has(item.id)),
  );
  // Si le stock le permet, les 20 questions de la série précédente sont exclues.
  const pool =
    fresh.reduce((total, group) => total + group.length, 0) >= count
      ? fresh
      : units;
  const selected: TrainingCandidate[] = [];
  const used = new Set<string>();

  const category = (group: TrainingCandidate[]) => {
    if (
      group.some((item) =>
        item.competencyIds.some((id) => input.priorityCompetencyIds.has(id)),
      )
    )
      return "priority";
    if (
      group.some((item) =>
        item.competencyIds.some((id) => input.reviewCompetencyIds.has(id)),
      )
    )
      return "review";
    return "progress";
  };
  const scored = pool
    .map((group) => ({
      group,
      category: category(group),
      // À catégorie égale : inédit, non répété immédiatement, puis erreur
      // ancienne et difficulté accessible. Le hasard départage les ex æquo.
      score:
        group.filter((item) => !input.seenQuestionIds.has(item.id)).length *
          100 +
        group.filter((item) => !input.previousQuestionIds.has(item.id)).length *
          20 +
        group.filter((item) => input.missedQuestionIds?.has(item.id)).length *
          10 -
        group.reduce(
          (sum, item) =>
            sum +
            Math.abs(
              item.difficulty - (input.targetDifficulty ?? item.difficulty),
            ),
          0,
        ) *
          5 +
        random(),
    }))
    .sort((a, b) => b.score - a.score);

  function take(categoryName: string | null, limit: number) {
    for (const unit of scored) {
      if (categoryName && unit.category !== categoryName) continue;
      if (
        used.has(unit.group[0].id) ||
        selected.length + unit.group.length > limit
      )
        continue;
      selected.push(...unit.group);
      used.add(unit.group[0].id);
    }
  }

  take("priority", Math.round(count * 0.6));
  take("review", Math.round(count * 0.8));
  take("progress", count);
  take(null, count);
  return selected;
}

type CandidateCursor = { id: string; passageId: string | null };
type CandidatePage = {
  where: {
    id: { notIn: string[]; gt?: string };
    passageId?: null;
    OR?: [{ passageId: { gt: string } }, { passageId: null }];
  };
  orderBy: [{ passageId: "asc" }, { id: "asc" }];
  take: number;
};

/** Keep passage siblings adjacent before limiting the result. With random
 * question IDs, a page ordered by ID alone can contain no complete passage.
 */
export async function loadCandidateWindow<T extends { id: string }>(
  fetchPage: (page: CandidatePage) => Promise<T[]>,
  previousQuestionIds: ReadonlySet<string>,
  cursor: CandidateCursor | undefined,
  limit: number,
  desired: number,
) {
  const candidates: T[] = [];
  async function append(excluded: string[], after?: CandidateCursor) {
    const where: CandidatePage["where"] = { id: { notIn: excluded } };
    // PostgreSQL sorts nulls last in ascending order. Advance past the
    // whole previous text or past a standalone question within the nulls.
    // A Prisma cursor on an excluded row can discard the entire first page.
    if (after?.passageId != null) {
      where.OR = [{ passageId: { gt: after.passageId } }, { passageId: null }];
    } else if (after) {
      where.passageId = null;
      where.id.gt = after.id;
    }
    const page = await fetchPage({
      where,
      orderBy: [{ passageId: "asc" }, { id: "asc" }],
      take: limit - candidates.length,
    });
    candidates.push(...page);
  }

  await append([...previousQuestionIds], cursor);
  if (cursor && candidates.length < limit) {
    // Wrap from the start without re-reading the end of the window.
    await append([...previousQuestionIds, ...candidates.map((q) => q.id)]);
  }
  if (
    candidates.length < desired &&
    candidates.length < limit &&
    previousQuestionIds.size
  ) {
    await append(candidates.map((q) => q.id));
  }
  return candidates;
}
