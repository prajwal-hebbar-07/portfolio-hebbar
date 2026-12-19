/* Shape of one contract page (/auth, /desktop, /ops, /web, /mobile).
   Copy only: layout lives in src/components, prices are derived in src/lib/rates.ts. */

export type Tone = 'accent' | 'status' | 'amber' | 'rose';

export interface Link {
  label: string;
  href?: string;
}

/** A headline split so the middle part can take the accent colour. */
export interface Headline {
  lead: string;
  accent: string;
  tail?: string;
}

export interface Track {
  /** Row name on the rate board, e.g. "End-to-end". */
  name: string;
  /** Short scope line under the name, e.g. "API + database + UI". */
  scope: string;
  /** Label in the hero glance panel, e.g. "END-TO-END". */
  glance: string;
  hourly: number;
  /** Plan-card notes (single-track pages only), one per plan in column order. */
  fits?: [string, string, string];
}

export interface Example {
  title: string;
  body: string;
  tag: string;
  tone: Tone;
}

export interface WorkItem {
  tone: Tone;
  /** Mono line above the name (category or stack). */
  kicker?: string;
  name?: string;
  status?: { label: string; tone: Tone };
  body: string;
  link?: Link;
  /** Mono footnote when there is no public link. */
  note?: string;
}

export interface ContractPage {
  meta: { title: string; description: string };
  /** Route crumb beside the name in the top bar, e.g. "/ops · Consoles, Forms & Dashboards". */
  crumb: string;
  navCta: string;
  hero: {
    pill: string;
    headline: Headline;
    lede: string;
    primary: string;
    secondary: Link;
    size?: 'md' | 'lg';
  };
  glance: {
    title: string;
    /** Rows after the rate rows (which come from pricing.tracks). */
    rows: { label: string; value: string }[];
    stack: { label: string; value: string };
  };
  situations: {
    eyebrow: string;
    title: string;
    items: { label: string; title: string; body?: string; fix: string }[];
  };
  why?: {
    eyebrow: string;
    title: string;
    items: { tone: Tone; label: string; title: string; body: string }[];
  };
  deliver: {
    eyebrow: string;
    title: string;
    aside?: string;
    items: { title: string; body: string }[];
  };
  pricing: {
    eyebrow: string;
    title: string;
    lead?: string;
    tracks: Track[];
    examples: Example[];
  };
  work?: {
    eyebrow: string;
    title: string;
    link?: Link;
    columns?: 2 | 3;
    items: WorkItem[];
  };
  process: {
    eyebrow: string;
    title: string;
    overlap?: string;
    steps: { title: string; body: string }[];
  };
  about?: {
    eyebrow: string;
    text: string;
    chips: { label: string; tone: Tone }[];
  };
  cta: {
    title: string;
    text: string;
    primary: string;
    secondary: Link;
  };
  footer: { left: Link[]; right: Link[] };
}
