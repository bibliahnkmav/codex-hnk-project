import { loadPracticeCatalog } from "@hnk/practice-catalog";

// Deliberately empty until individual records pass source, editorial and rights review.
// This module exposes only structurally valid metadata; it never grants preview or execution.
const catalogRecords: unknown[] = [];

export const practiceCatalogSnapshot = loadPracticeCatalog(catalogRecords);
