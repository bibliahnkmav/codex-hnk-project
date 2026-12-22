export type KnowledgeLensStatus = 'CONFIRMED' | 'PARTIAL' | 'UNRESOLVED' | 'UNAVAILABLE';

export type KnowledgeLensProjection = Readonly<{
  subject: Readonly<{
    level_id: string | null;
    label: string;
    day_range: string | null;
    executable_days: number;
    structural_state: string;
  }>;
  canon: Readonly<{
    status: KnowledgeLensStatus;
    authority: string | null;
    note: string | null;
  }>;
  claims: Readonly<{
    status: KnowledgeLensStatus;
    count: number;
    items: readonly Readonly<{
      claim_id: string;
      statement: string;
      scope: string;
      status: KnowledgeLensStatus;
      gaps: readonly string[];
      conflicts: readonly string[];
    }>[];
  }>;
  evidence: Readonly<{
    status: KnowledgeLensStatus;
    coverage_label: string | null;
    evidence_count: number;
    missing_requirements: readonly string[];
    truth_assessed: false;
    causal_claim_permitted: false;
    metaphysical_proof_permitted: false;
  }>;
  correspondences: Readonly<{
    status: KnowledgeLensStatus;
    record_count: number;
    domains: readonly string[];
    traditions: readonly string[];
    gaps: readonly string[];
    conflicts: readonly string[];
  }>;
  limitations: readonly string[];
}>;

export type KnowledgeLensInput = Readonly<{
  level_id?: string;
  correspondence_registry?: unknown;
  bindings?: Readonly<Record<string, unknown>>;
  claim_dossiers?: readonly unknown[];
  validate_claim_dossier?: (dossier: unknown) => Readonly<{ ok: boolean }>;
  evidence_evaluations?: readonly unknown[];
}>;

export function projectKnowledgeLens(input?: KnowledgeLensInput): KnowledgeLensProjection;
