import { ctaText, emailLink, footer, overlap } from './shared';
import type { ContractPage } from './types';

export const web: ContractPage = {
  meta: {
    title: 'Prajwal Hebbar — Full-stack web apps, from database schema to deploy',
    description:
      'I design, build and ship full-stack web apps: React frontends, Node.js/Hono APIs, PostgreSQL/SQLite, auth, tests and Docker CI/CD. Senior full-stack engineer in Bengaluru, India. Hourly or retainer.',
  },
  crumb: '/web · Full-Stack Web Apps',
  navCta: 'Book a call',
  hero: {
    pill: 'END-TO-END WEB APPS · FRONTEND + BACKEND + DEPLOY',
    headline: { lead: 'I design, build and ship your', accent: 'full-stack web app', tail: '— from database schema to production deploy.' },
    lede: 'Frontend UI, Node.js/Hono APIs, PostgreSQL/SQLite schemas, authentication, tests, and Docker CI/CD owned by one senior engineer — Prajwal Hebbar in Bengaluru (~5 years experience).',
    primary: 'Book a 30-min call (Calendly)',
    secondary: emailLink,
  },
  glance: {
    title: 'AT A GLANCE',
    rows: [{ label: 'TIMELINE', value: 'Scoped after 30-min call' }],
    stack: { label: 'CORE STACK', value: 'Next.js · React · Node.js · Hono · PostgreSQL · Docker' },
  },
  situations: {
    eyebrow: 'SOUND FAMILIAR?',
    title: 'One owner across UI, API, database, and production infrastructure.',
    items: [
      { label: '01 · ZERO-TO-ONE', title: 'You need a complete product, not just mockups', fix: 'I build the React/Next.js frontend, Hono/Node.js API, and PostgreSQL database together.' },
      { label: '02 · FRAGILE MVP', title: 'Your prototype breaks with real traffic', fix: 'I harden contracts with Zod validation, proper auth, SQL migrations, and Playwright tests.' },
      { label: '03 · DEPLOY FRICTION', title: 'Shipping releases feels risky and manual', fix: 'I containerize the stack with Docker Compose, Nginx/Caddy, and automated GitHub Actions CI.' },
    ],
  },
  why: {
    eyebrow: '01 / WHY ONE FULL-STACK OWNER',
    title: 'Move faster without frontend-backend handoff delays.',
    items: [
      { tone: 'status', label: 'ZERO HANDOFFS', title: 'UI & API stay in lockstep', body: 'No waiting days for an endpoint change. Schema, backend handler, and React screen ship together.' },
      { tone: 'accent', label: 'TYPE-SAFE CONTRACTS', title: 'Validated end to end', body: 'Shared TypeScript and Zod contracts pin every request, migration, and transaction cleanly.' },
      { tone: 'amber', label: 'PRODUCTION GRADE', title: 'Built to run reliably', body: 'Auth, rate limits, Vitest & Playwright suites, Docker Compose, and handover docs from day one.' },
    ],
  },
  deliver: {
    eyebrow: '02 / WHAT I DELIVER',
    title: 'Every layer of a production web app, cleanly engineered.',
    items: [
      { title: 'React & Next.js Frontend', body: 'Responsive TypeScript interfaces with TanStack Query, Redux Toolkit, and clean component architecture.' },
      { title: 'Node.js & Hono Backend APIs', body: 'Versioned REST endpoints, Zod request/response validation, and transactional business rules.' },
      { title: 'PostgreSQL & SQLite Data Layer', body: 'Normalized schemas, Drizzle ORM, versioned SQL migrations, and trigger-enforced audit logs.' },
      { title: 'Auth, RBAC & Security', body: 'OIDC/OAuth2 or argon2id sessions, role-based access control, CSRF origin checks, and encryption.' },
      { title: 'Testing & Docker / CI Deploy', body: 'Vitest & Playwright test suites, Docker Compose + Nginx/Caddy, and GitHub Actions CI/CD.' },
    ],
  },
  pricing: {
    eyebrow: '03 / WAYS TO WORK WITH ME',
    title: 'Simple hourly or retainer terms — pick what fits your scope.',
    lead: 'Two tracks, same hours. End-to-end builds and frontend-only work are priced separately, with the same retainer discounts.',
    tracks: [
      { name: 'End-to-end', scope: 'Backend + database + frontend', glance: 'END-TO-END', hourly: 30 },
      { name: 'UI / features', scope: 'Frontend-only work', glance: 'UI / FEATURES', hourly: 25 },
    ],
    examples: [
      { title: 'Example Scope: Full-Stack Web App', body: 'PostgreSQL schema, Hono/Node.js API, auth, React UI, and Docker deployment.', tag: 'Retainer', tone: 'status' },
      { title: 'Example Scope: API & CI Hardening', body: 'Add Zod contracts, SQL migrations, Playwright tests, and GitHub Actions CI.', tag: 'Hourly', tone: 'amber' },
    ],
  },
  work: {
    eyebrow: '04 / FULL-STACK SYSTEMS BUILT',
    title: 'Web applications and backend services shipped end to end.',
    items: [
      { tone: 'accent', kicker: 'HONO · POSTGRESQL 17 · DRIZZLE · REACT 19', name: 'Playbook', body: 'Sprint engine with transactional workspace locks, argon2id auth, encrypted API keys, and PGlite/Postgres migration tests.' },
      { tone: 'status', kicker: 'HONO · ZITADEL · POSTGRESQL · DOCKER COMPOSE', name: 'Central Auth Service', body: 'OIDC sign-in service, /v1 account API, admin console, hash-chained audit logs, Caddy reverse proxy, and Playwright suites.' },
      { tone: 'amber', kicker: 'REACT 19 · NODE.JS · SQLITE · NGINX', name: 'Compliance Reporting Portal', body: 'Owned end to end: Zod-validated Excel uploads, role-gated API, trigger-enforced append-only audit tables, and Docker Compose deploy.' },
    ],
  },
  process: {
    eyebrow: '05 / HOW I WORK',
    title: 'Weekly deployed demos with live US & UK call overlap.',
    overlap: overlap.full,
    steps: [
      { title: 'Short 30-min call', body: 'Walk through product requirements, data model, and deployment goals.' },
      { title: 'Agree scope & hours', body: 'Written breakdown of milestones and hour estimate; hourly or retainer.' },
      { title: 'Weekly shipped PRs', body: 'Every week: live staging updates, merged PRs, and hours used.' },
      { title: 'Handover with docs', body: 'Clean codebase, ADRs, migrations, and deploy docs your team owns.' },
    ],
  },
  about: {
    eyebrow: '06 / ABOUT',
    text: "I'm Prajwal Hebbar, a senior full-stack engineer in Bengaluru, India with nearly 5 years of experience shipping production TypeScript web apps, Node.js APIs, and PostgreSQL/SQLite backends. You work directly with the engineer building every layer.",
    chips: [
      { label: 'Next.js / React', tone: 'accent' },
      { label: 'Node.js / Hono', tone: 'status' },
      { label: 'TypeScript', tone: 'amber' },
      { label: 'PostgreSQL / SQLite', tone: 'rose' },
      { label: 'Docker / CI', tone: 'accent' },
    ],
  },
  cta: {
    title: 'Ready to ship your full-stack web app?',
    text: ctaText,
    primary: 'Book a call',
    secondary: emailLink,
  },
  footer,
};
