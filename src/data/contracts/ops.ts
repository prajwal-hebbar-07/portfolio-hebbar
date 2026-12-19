import { ctaText, emailLink, footer, overlap } from './shared';
import type { ContractPage } from './types';

export const ops: ContractPage = {
  meta: {
    title: 'Prajwal Hebbar — Admin consoles, forms and dashboards for ops teams',
    description:
      'I build the admin consoles, configurable forms and dashboards your ops team runs on, end to end. Senior full-stack engineer in Bengaluru, India. Hourly or retainer.',
  },
  crumb: '/ops · Consoles, Forms & Dashboards',
  navCta: 'Book a call',
  hero: {
    pill: 'INTERNAL TOOLS · ADMIN CONSOLES · FORM BUILDERS',
    headline: { lead: 'I build the', accent: 'admin consoles, forms and dashboards', tail: 'your ops team actually wants to use.' },
    lede: 'For ops-heavy companies stuck on fragile spreadsheets or slow internal tools — built directly by Prajwal Hebbar, Senior Full-Stack Engineer in Bengaluru (~5 years experience).',
    primary: 'Book a 30-min call (Calendly)',
    secondary: emailLink,
  },
  glance: {
    title: 'AT A GLANCE',
    rows: [{ label: 'OVERLAP', value: overlap.glance }],
    stack: { label: 'CORE STACK', value: 'Next.js · React · Node.js · TypeScript · PostgreSQL' },
  },
  situations: {
    eyebrow: 'SOUND FAMILIAR?',
    title: 'Move ops teams out of spreadsheets and into tools they trust.',
    items: [
      { label: '01 · SPREADSHEET OPS', title: 'Your team runs on spreadsheets', fix: 'I turn them into an admin console with roles and audit trails.' },
      { label: '02 · FORM BOTTLENECKS', title: 'Every new form needs a developer', fix: 'I build a form system your team configures without code.' },
      { label: '03 · REPORTING GAPS', title: 'Reports are slow or nobody trusts them', fix: 'I build dashboards from one source of truth, with CSV/Excel import.' },
    ],
  },
  why: {
    eyebrow: '01 / THE PROBLEM',
    title: 'Ops slows down when workflows stay trapped in sheets and tickets.',
    items: [
      { tone: 'rose', label: 'SPREADSHEETS', title: 'Work living in spreadsheets', body: 'Operational data passed across copied files with no role checks, validation, or record of who changed a row.' },
      { tone: 'amber', label: 'HARDCODED FORMS', title: 'Forms needing dev changes', body: 'Adding a field, rule, or approval step waits in an engineering queue instead of being updated by ops.' },
      { tone: 'accent', label: 'UNRELIABLE REPORTS', title: 'Dashboards nobody trusts', body: 'Slow pages and conflicting spreadsheet exports force managers to verify numbers manually before decisions.' },
    ],
  },
  deliver: {
    eyebrow: '02 / WHAT I DELIVER',
    title: 'Internal tools engineered for accuracy, speed, and accountability.',
    items: [
      { title: 'Admin Consoles with Roles', body: 'Role-gated operational consoles with clear hierarchy, permissions, and safe action controls.' },
      { title: 'Configurable Form Builders', body: 'Schema-driven form systems so non-engineers update fields, visibility, and validations without deploys.' },
      { title: 'CSV / Excel Import', body: 'Validated bulk ingestion with pre-commit previews and strict guards rejecting malformed or script cells.' },
      { title: 'Dashboards & Reports', body: 'Fast reporting views backed by one PostgreSQL/SQLite source of truth so numbers always match.' },
      { title: 'Audit Trails & Approval Flows', body: 'Maker-checker review states and append-only audit logs tracking every upload, edit, and sign-off.' },
    ],
  },
  pricing: {
    eyebrow: '03 / WAYS TO WORK WITH ME',
    title: 'Hourly or retainer billing — never rigid fixed-price contracts.',
    lead: 'Two tracks, same hours. End-to-end builds and UI / feature work are priced separately, with the same retainer discounts.',
    tracks: [
      { name: 'End-to-end', scope: 'API + database + UI', glance: 'END-TO-END', hourly: 35 },
      { name: 'UI / features', scope: 'Existing API, frontend work', glance: 'UI / FEATURES', hourly: 25 },
    ],
    examples: [],
  },
  work: {
    eyebrow: '04 / RELEVANT EXPERIENCE',
    title: 'Production internal platforms built and owned end to end.',
    items: [
      { tone: 'accent', kicker: 'FORM PLATFORMS', body: 'Started and led a schema-driven forms platform through three versions, including a TypeScript rewrite.' },
      { tone: 'amber', kicker: 'ADMIN CONSOLES', body: 'Built an enterprise admin console with role-based access, drag-and-drop template builders, and bulk imports.' },
      { tone: 'status', kicker: 'REPORTING & AUDITS', body: 'Own a compliance reporting dashboard end to end, with validated Excel ingestion and append-only audit tables.' },
    ],
  },
  process: {
    eyebrow: '05 / HOW I WORK',
    title: 'Weekly demos with live US & UK call overlap.',
    overlap: overlap.full,
    steps: [
      { title: 'Short 30-min call', body: 'Review where your ops team is stuck in spreadsheets, forms, or reports.' },
      { title: 'Agree scope & hours', body: 'Written deliverables and hour estimate; hourly or retainer.' },
      { title: 'Weekly demos', body: 'Every week you test working software alongside your ops team.' },
      { title: 'Handover with docs', body: 'Your team receives clean code, schemas, and plain-English docs.' },
    ],
  },
  about: {
    eyebrow: '06 / ABOUT',
    text: "I'm Prajwal Hebbar, a senior full-stack engineer in Bengaluru, India with nearly 5 years of experience turning complex operational rules into internal software teams rely on. You work directly with the engineer designing the data model, building the UI, and shipping releases.",
    chips: [
      { label: 'Next.js', tone: 'accent' },
      { label: 'React', tone: 'accent' },
      { label: 'Node.js', tone: 'status' },
      { label: 'TypeScript', tone: 'amber' },
      { label: 'PostgreSQL', tone: 'rose' },
    ],
  },
  cta: {
    title: 'Ready to replace fragile spreadsheets with tools your team loves?',
    text: ctaText,
    primary: 'Book a call',
    secondary: emailLink,
  },
  footer,
};
