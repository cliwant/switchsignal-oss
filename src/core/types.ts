export type SourceStatus =
  | "official_dated_change"
  | "archived_before_after"
  | "captured_snapshot"
  | "official_current"
  | "third_party_reported"
  | "public_reaction"
  | "unknown";

export type EvidenceStrength = "Strong" | "Medium-high" | "Medium" | "Medium-low" | "Low";

export type EvidenceRow = {
  tool: string;
  status: string;
  strength: EvidenceStrength;
  sourceStatus: SourceStatus;
  evidence: string;
  angle: string;
  score: number;
  urls: string[];
  beforeValue?: string;
  afterValue?: string;
  affectedSegment?: string;
  whyItMatters?: string;
};

export type ReactionRow = {
  source: string;
  status: string;
  evidence: string;
  implication: string;
  url: string;
};

export type Category = {
  id: string;
  name: string;
  category: string;
  publishabilityScore: number;
  claimBoundary: string;
  firstSegment: string;
  safeUse: string;
  unsafeClaims: string[];
  nextEvidenceActions: string[];
  evidenceRows: EvidenceRow[];
  reactionRows: ReactionRow[];
};

export type Signal = {
  id: string;
  categoryId: string;
  category: string;
  competitorName: string;
  title: string;
  changeType: string;
  beforeValue: string | null;
  afterValue: string | null;
  affectedSegment: string;
  whyItMatters: string;
  recommendedAngle: string;
  evidence: Array<{
    label: string;
    url: string | null;
    quote: string | null;
    sourceStatus: SourceStatus;
  }>;
  dislocationScore: number;
  sourceBoundary: string;
  confidence: "high" | "medium" | "low";
  cannotClaim: string[];
  nextStep: string;
};

export type CampaignPack = {
  title: string;
  positioningAngle: string;
  landingBrief: string;
  comparisonBrief: string;
  searchKeywords: string[];
  communityResponse: string;
  leadEmail: string;
  migrationChecklist: string[];
  faqObjections: string[];
  actionPlan: string[];
  clientMemo: string;
  proofTable: Array<{
    claim: string;
    evidence: string;
    boundary: string;
    verificationStep: string;
  }>;
  clientDecision: {
    recommendedDecision: string;
    reasonToActNow: string;
    reasonToWait: string;
    owner: string;
    dueWindow: string;
  };
  executionChecklist: string[];
  qualityScore: {
    specificity: number;
    evidenceQuality: number;
    actionability: number;
    businessRelevance: number;
    trustworthiness: number;
    repeatUsageValue: number;
    average: number;
    verdict: string;
  };
  sourceBoundary: string;
  confidence: {
    level: "high" | "medium" | "low";
    rationale: string;
  };
  cannotClaim: string[];
  outcomeFeedbackPath: string;
  generationSource: "deterministic" | "openrouter" | "openai-compatible";
};
