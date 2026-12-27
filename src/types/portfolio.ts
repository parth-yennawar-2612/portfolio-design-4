export type Discipline =
  | 'Research & Innovation'
  | 'Academic Infrastructure'
  | 'Campus Development'
  | 'Sustainability & Governance';

export type AspectPreset = 'tall' | 'portrait' | 'square' | 'wide';

export interface TechnicalMetric {
  label: string;
  value: string;
  unit?: string;
}

export interface ComparisonSpec {
  title: string;
  caption: string;
  beforeLabel: string;
  afterLabel: string;
  beforeSubtitle: string;
  afterSubtitle: string;
  beforePoints: string[];
  afterPoints: string[];
  variant: 'baseline-modern' | 'luminance-calibration' | 'grid-density';
}

export interface CaseStudySection {
  id: string;
  plateNumber: string;
  heading: string;
  body: string[];
  pullQuote?: {
    quote: string;
    attribution: string;
  };
  visualCaption: string;
  visualVariant: 'architectural-elevation' | 'campus-plan' | 'archive-matrix' | 'energy-grid' | 'lab-layout';
}

export interface ProjectArtifact {
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  year: string;
  client: string;
  location: string;
  discipline: Discipline;
  role: string;
  timeline: string;
  coordinates: string;
  stack: string[];
  aspect: AspectPreset;
  summary: string;
  coreObjective: string;
  technicalArchitecture: string;
  ledgerNote: string;
  metrics: TechnicalMetric[];
  comparison: ComparisonSpec;
  sections: CaseStudySection[];
  imageSrc: string;
  imageAlt: string;
}

export interface MilestoneEntry {
  year: string;
  period: string;
  institution: string;
  location: string;
  role: string;
  summary: string;
  contextualNote: string;
}

export interface CapabilityAxis {
  code: string;
  domain: string;
  thesis: string;
  instruments: {
    name: string;
    specification: string;
    maturity: string;
  }[];
}
