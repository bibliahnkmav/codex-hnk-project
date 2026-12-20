import type { PracticeCatalogEntry } from "./types.js";
import { validatePracticeCatalogEntry } from "./validation.js";

export interface CatalogEntryLoadError {
  index: number;
  practice_id?: string;
  errors: string[];
}

export interface PracticeCatalogLoadResult {
  entries: PracticeCatalogEntry[];
  errors: CatalogEntryLoadError[];
}

/**
 * Validates an in-memory catalog payload without reading files, fetching
 * sources, or promoting an entry's declared admission level.
 * Admission must be reevaluated with evidence through evaluatePracticeAdmission.
 */
export function loadPracticeCatalog(input: unknown): PracticeCatalogLoadResult {
  if (!Array.isArray(input)) {
    return {
      entries: [],
      errors: [{ index: -1, errors: ["catalog payload must be an array"] }],
    };
  }

  const candidates: Array<{ index: number; entry: PracticeCatalogEntry }> = [];
  const errors: CatalogEntryLoadError[] = [];
  const indexesById = new Map<string, number[]>();

  input.forEach((raw, index) => {
    const validationErrors = validatePracticeCatalogEntry(raw);
    if (validationErrors.length) {
      errors.push({
        index,
        ...(typeof raw === "object" && raw !== null && "practice_id" in raw &&
          typeof raw.practice_id === "string" ? { practice_id: raw.practice_id } : {}),
        errors: validationErrors,
      });
      return;
    }

    const entry = raw as PracticeCatalogEntry;
    const indexes = indexesById.get(entry.practice_id) ?? [];
    indexes.push(index);
    indexesById.set(entry.practice_id, indexes);
    candidates.push({ index, entry });
  });

  const duplicateIndexes = new Set<number>();
  for (const [practiceId, indexes] of indexesById) {
    if (indexes.length < 2) continue;
    for (const index of indexes) duplicateIndexes.add(index);
    errors.push({
      index: indexes[0],
      practice_id: practiceId,
      errors: [`duplicate practice_id appears at catalog indexes: ${indexes.join(", ")}`],
    });
  }

  return {
    entries: candidates
      .filter(({ index }) => !duplicateIndexes.has(index))
      .map(({ entry }) => entry),
    errors,
  };
}
