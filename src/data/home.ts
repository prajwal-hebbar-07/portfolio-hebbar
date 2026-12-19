/* Home page copy, as designed in Paper ("Portfolio (/)").
   Facts match portfolio.ts, which stays the full source for the résumé-level detail and the assistant grounding.
   The home page never links to the contract pages (/auth, /desktop, /ops, /web, /mobile). */
import { profile } from './portfolio';
import type { Headline, Tone, WorkItem } from './contracts/types';

export const resume = '/Prajwal%20Hebbar%20-%20Resume.pdf';

export const nav = [
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#stack', label: 'Stack' },
  { href: '#contact', label: 'Contact' },
];

export const hero: { pill: string; headline: Headline; lede: string } = {
  pill: `${profile.status} · ${profile.location}`,
  headline: { lead: profile.title, accent: 'building enterprise software', tail: 'end to end.' },
  lede: 'Nearly 5 years taking complex products from customer discovery to production — schema-driven React platforms, TypeScript & Node.js APIs, multi-tenant OIDC auth, SQLite/PostgreSQL systems, and CI/CD.',
};

export const glance = {
  title: 'AT A GLANCE',
  status: 'LYIK · Senior Engineer',
  notes: [
    {
      label: 'OWNERSHIP & IMPACT',
      tone: 'amber' as Tone,
      text: 'Promoted to Senior Engineer in Apr 2026. Client-facing owner across 5 enterprise products with 30%+ efficiency gains and intern mentoring.',
    },
    {
      label: 'CORE ARCHITECTURE',
      tone: 'accent' as Tone,
      text: 'TypeScript monorepos, schema-driven React engines, Node.js APIs, OIDC auth, PostgreSQL/SQLite, Playwright & Docker CI/CD.',
    },
  ],
  facts: [
    { label: 'EDUCATION', value: 'B.E. CSE · VVCE Mysuru' },
    { label: 'LANGUAGES', value: 'EN · KN · HI' },
  ],
};

export const impact: { value: string; label: string; tone: Tone }[] = [
  { value: '~5 Years', label: 'Production full-stack delivery', tone: 'accent' },
  { value: '30%+ Gain', label: 'Client-facing platform efficiency', tone: 'status' },
  { value: '5 Products', label: 'Enterprise platforms shipped at LYIK', tone: 'amber' },
  { value: 'End-to-End', label: 'Discovery, architecture, CI & handover', tone: 'rose' },
];

export const experience = {
  eyebrow: '01 / EXPERIENCE',
  title: 'Proven ownership from startup POCs to multi-tenant enterprise platforms.',
  lead: 'Promoted to Senior Engineer after leading three generations of LYIK’s configurable form platform and owning a regulated financial-services system end to end.',
  current: {
    company: 'LYIK Technologies Pvt. Ltd.',
    status: 'Current',
    earlier: 'Enterprise Engineer (Apr 2023 – Mar 2026)',
    now: 'Senior Engineer (Apr 2026 – Present)',
    when: 'Apr 2023 — Present',
    where: 'On-site · Bengaluru',
    products: [
      {
        name: 'Forms Platform v1 → v2 → v3',
        role: 'Started v1 · Led v2 · Core v3',
        tone: 'accent' as Tone,
        when: 'Oct 2024 — Present',
        summary: 'Three generations of a configurable, multi-tenant onboarding platform driving 30%+ customer efficiency gains.',
        detail: 'Restructured v3 into a Turborepo/pnpm monorepo; built multi-org OIDC sign-in, schema-driven rendering engine, GuardRail RBAC & maker-checker state machine, video-KYC flow, Playwright/Vitest suites, and Azure CI/CD.',
      },
      {
        name: 'Regulatory Compliance Dashboard',
        role: 'Full-Stack Owner',
        tone: 'amber' as Tone,
        when: 'Feb 2026 — Oct 2026',
        summary: 'Monthly regulatory reporting portal for a financial-services client, owned from discovery to production.',
        detail: 'React 19 + Node.js API on SQLite behind Nginx/Docker Compose; Zod-validated Excel uploads with pre-commit preview, role-restricted actions, trigger-enforced append-only audit tables, and mentored an intern on extensions.',
      },
      {
        name: 'Enterprise Console & Core',
        role: 'Top Contributor',
        tone: 'rose' as Tone,
        when: 'Apr 2023 — Sep 2024',
        summary: 'Next.js console for enterprise onboarding, drag-and-drop form building, and verifiable credential issuing.',
        detail: 'Built with Next.js, MUI, Redux Toolkit & CASL RBAC; CSV form import, live field preview, QR-code credential issuing, payment gateway integration, plus Python forms API optimization and Next.js 15 site migration.',
      },
    ],
    tech: [
      { label: 'React 19', tone: 'accent' },
      { label: 'Next.js', tone: 'accent' },
      { label: 'TypeScript', tone: 'accent' },
      { label: 'Turborepo', tone: 'amber' },
      { label: 'Node.js', tone: 'amber' },
      { label: 'SQLite', tone: 'amber' },
      { label: 'Playwright', tone: 'status' },
      { label: 'Docker / Azure CI', tone: 'status' },
    ] as { label: string; tone: Tone }[],
  },
  past: [
    {
      company: 'Content Enablers Inc.',
      role: 'Associate Web Developer',
      summary: 'Led company website revamp with React & Bootstrap 5, integrated Strapi CMS, and wired Google Analytics & Tag Manager for product insight.',
      when: 'Mar 2022 — Mar 2023',
      where: 'Remote · Bengaluru',
    },
  ],
};

export const projects = {
  eyebrow: '02 / SELECTED SYSTEMS',
  title: 'Production systems & local-first software built end to end.',
  link: { label: `${profile.githubLabel} ↗`, href: profile.github },
  featured: [
    {
      tone: 'accent',
      kicker: 'IDENTITY & INFRASTRUCTURE',
      status: { label: 'Built', tone: 'accent' },
      name: 'Central Auth Service',
      body: 'One OIDC sign-in service & admin console shared across apps in front of self-hosted ZITADEL — provider-independent IdP layer, passkeys/TOTP, client-credentials API, and hash-chained PostgreSQL audit log.',
      meta: 'Hono · React · ZITADEL · PostgreSQL · Caddy',
      note: 'Private · Docker Stack',
    },
    {
      tone: 'status',
      kicker: 'MOBILE · DESKTOP · CLI MONOREPO',
      status: { label: 'Shipped', tone: 'status' },
      name: 'Logbook',
      body: 'Personal attendance & leave tracker across an Expo Android app, Tauri 2 Mac widget, native SwiftUI WidgetKit, and Ink terminal CLI — all sharing one pure TypeScript core and signed auto-updates.',
      meta: 'Expo · Tauri 2 · SwiftUI · Ink CLI',
      link: { label: 'GitHub ↗', href: `${profile.github}/tracker-mobile` },
    },
  ] as (WorkItem & { meta: string })[],
  more: [
    {
      name: 'LedgerFlow',
      body: 'Local-first desktop expense tracker — SQL-derived balances, minisign auto-update, optional Ollama categorization.',
      stack: 'Tauri 2 · React 19 · SQLite',
      status: 'Shipped ↗',
      href: `${profile.github}/ledger-flow`,
    },
    {
      name: 'Prompt Burn',
      body: 'Desktop app & VS Code tab tracking local AI coding token usage and provider windows on one SQLite database.',
      stack: 'Tauri 2 · VS Code · SQLite',
      status: 'Shipped ↗',
      href: `${profile.github}/prompt-burn`,
    },
    {
      name: 'Playbook',
      body: 'Small-team sprint engine — pure domain rules, transactional workspace locks, argon2id auth & encrypted Ollama keys.',
      stack: 'Hono · PostgreSQL 17 · Drizzle',
      status: 'In Progress',
      tone: 'amber' as Tone,
    },
    {
      name: 'GrowthOS',
      body: 'Local-first macOS & mobile study tracker sharing TypeScript domain models across Tauri 2 and Expo 57.',
      stack: 'Tauri 2 · Expo 57 · SQLite',
      status: 'Shipped',
      tone: 'status' as Tone,
    },
  ] as { name: string; body: string; stack: string; status: string; href?: string; tone?: Tone }[],
};

export const capabilities = {
  eyebrow: '03 / CAPABILITIES',
  title: 'Full-stack depth, from UI architecture to production auth & CI.',
  groups: [
    { title: 'Frontend & Systems', tone: 'accent', items: 'React 19 · Next.js · Astro · TypeScript · Redux Toolkit · TanStack Query · Schema-driven UI · Material UI · Tailwind CSS · Design Tokens' },
    { title: 'Backend & Data', tone: 'amber', items: 'Node.js · Hono · REST APIs · Zod Contracts · PostgreSQL · SQLite · Drizzle ORM · SQL Migrations · Offline Sync · Excel / CSV Ingestion' },
    { title: 'Auth, Security & QA', tone: 'status', items: 'OIDC / OAuth2 · SAML SSO · ZITADEL · Passkeys & TOTP · RBAC / CASL · Audit Logs · argon2id · Vitest · Playwright' },
    { title: 'Infra, Mobile & Delivery', tone: 'rose', items: 'Docker Compose · Nginx · GitHub Actions · Azure / Vercel · Tauri 2 · Expo / React Native · Turborepo · Client Discovery & Mentoring' },
  ] as { title: string; tone: Tone; items: string }[],
};

export const contact = {
  eyebrow: '04 / CONTACT',
  title: 'Open to senior engineering opportunities.',
  text: 'Based in Bengaluru, India (remote or hybrid). Reach out directly by email or phone, or download the full résumé PDF.',
  rows: [
    { label: 'EMAIL', value: profile.email, href: `mailto:${profile.email}` },
    { label: 'PHONE', value: profile.phone, href: `tel:${profile.phoneHref}` },
    { label: 'LINKEDIN', value: `${profile.linkedinLabel} ↗`, href: profile.linkedin, accent: true },
    { label: 'GITHUB', value: `${profile.githubLabel} ↗`, href: profile.github, accent: true },
  ],
};

export const footer = {
  left: [{ label: `© ${new Date().getFullYear()} ${profile.name} · ${profile.location}` }],
  right: [{ label: `${profile.title} · React, TypeScript & Node.js` }],
};
