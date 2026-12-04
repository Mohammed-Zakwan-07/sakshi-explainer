export type PlaybackStatus = 'idle' | 'playing' | 'paused' | 'completed';

export interface SceneMeta {
  id: string;
  number: string;
  title: string;
  headline: string;
  supportingSentence?: string;
  layout: 'centered' | 'split';
}

export interface CompetencyItem {
  id: string;
  name: string;
  weight: number;
  coreQuestion: string;
  followUpGuideline: string;
  timeBudgetMinutes: number;
  rubric: {
    score: string;
    descriptor: string;
  }[];
}

export interface InterviewTurn {
  id: string;
  speaker: 'ai' | 'candidate';
  stage: string;
  competency: string;
  timestamp: string;
  text: string;
  evidenceHighlight?: string;
  isEvidence?: boolean;
}

export type AdaptiveChoiceId = 'vague' | 'detailed' | 'missing';

export interface AdaptiveBranch {
  id: AdaptiveChoiceId;
  label: string;
  candidateAnswer: string;
  diagnosis: string;
  diagnosisTone: 'amber' | 'teal' | 'coral';
  followUpQuestion: string;
  planAnchor: string;
  secondAnswer: string;
  extractedEvidence: string;
}

export interface UseCaseStep {
  id: string;
  label: string;
  actor: 'candidate' | 'recruiter' | 'system' | 'manager';
  detail: string;
}

export interface UseCaseScenario {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  context: string;
  steps: UseCaseStep[];
  finalMessage: string;
}

export interface BoundaryRequest {
  id: string;
  requestText: string;
  supported: boolean;
  category: string;
  responseText: string;
  detailText: string;
}

export interface TargetMetric {
  id: string;
  title: string;
  targets: string[];
  measurement: string;
  methodologyTitle: string;
  methodologySteps: string[];
  chartType: 'latency' | 'ratio' | 'kappa' | 'duration' | 'rate' | 'rating';
  caveat?: string;
}
