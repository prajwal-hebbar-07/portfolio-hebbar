import { ctaText, emailLink, footer, github, overlap, repo } from './shared';
import type { ContractPage } from './types';

export const mobile: ContractPage = {
  meta: {
    title: 'Prajwal Hebbar — Android and iOS apps with the backend API behind them',
    description:
      'I build Expo / React Native apps for Android and iOS together with their Node.js API, offline sync and release pipelines. Senior full-stack engineer in Bengaluru, India. Hourly or retainer.',
  },
  crumb: '/mobile · Expo + Backend Sync',
  navCta: 'Book a call',
  hero: {
    pill: 'ANDROID & IOS APPS · EXPO + BACKEND API',
    headline: { lead: 'I build your', accent: 'Android & iOS mobile app and the backend API', tail: 'behind it — offline-ready and shipped end to end.' },
    lede: 'Expo / React Native apps paired with a Node.js API, PostgreSQL/SQLite offline sync, auth, and automated release pipelines — built directly by Prajwal Hebbar in Bengaluru (~5 years experience).',
    primary: 'Book a 30-min call (Calendly)',
    secondary: emailLink,
  },
  glance: {
    title: 'AT A GLANCE',
    rows: [{ label: 'TIMELINE', value: 'Scoped after 30-min call' }],
    stack: { label: 'CORE STACK', value: 'Expo · React Native · Node.js · Hono · SQLite · PostgreSQL' },
  },
  situations: {
    eyebrow: 'SOUND FAMILIAR?',
    title: 'Mobile app and backend built from one shared contract.',
    items: [
      { label: '01 · MOBILE + SERVER', title: 'You need both a mobile app and its backend', fix: 'I build the Expo React Native app, Node.js/Hono API, and database as one cohesive system.' },
      { label: '02 · OFFLINE FIELD USE', title: "Users lose signal and can't lose data", fix: 'I add local persistence and an outbox/sync contract that merges safely when back online.' },
      { label: '03 · SHARED LOGIC', title: 'Mobile and web/server keep drifting apart', fix: 'I share one TypeScript domain and Zod validation package across mobile and backend.' },
    ],
  },
  why: {
    eyebrow: '01 / WHY ONE MOBILE + BACKEND OWNER',
    title: 'One shared core across phone, API, and database.',
    items: [
      { tone: 'status', label: 'ONE SHARED CORE', title: 'Zero duplicate business logic', body: 'Types, Zod validators, and domain rules live in one workspace package shared by app and server.' },
      { tone: 'accent', label: 'OFFLINE FIRST', title: 'Works without signal', body: 'Local storage keeps screens instant offline, syncing deltas cleanly to SQLite or PostgreSQL.' },
      { tone: 'amber', label: 'AUTOMATED RELEASES', title: 'Clean builds every push', body: 'GitHub Actions cuts versioned Android APKs/builds and publishes backend Docker images cleanly.' },
    ],
  },
  deliver: {
    eyebrow: '02 / WHAT I DELIVER',
    title: 'Complete mobile clients backed by a real, tested API.',
    items: [
      { title: 'Expo / React Native Apps', body: 'Cross-platform Android and iOS apps sharing one TypeScript core across devices.' },
      { title: 'Node.js & Hono Backend API', body: 'REST and sync APIs backed by PostgreSQL or SQLite with Zod contract validation.' },
      { title: 'Offline Storage & Sync', body: 'Outbox queues and reusable sync clients that merge local and remote changes cleanly.' },
      { title: 'Auth, Tokens & Backups', body: 'OAuth2/OIDC sign-in, session refresh, and versioned JSON backup/restore flows.' },
      { title: 'App & Server Release CI', body: 'GitHub Actions cutting versioned Android APKs/builds and publishing Dockerized backend releases.' },
    ],
  },
  pricing: {
    eyebrow: '03 / WAYS TO WORK WITH ME',
    title: 'Simple hourly or retainer terms — pick what fits your scope.',
    lead: 'Two tracks, same hours. End-to-end builds and mobile UI-only work are priced separately, with the same retainer discounts.',
    tracks: [
      { name: 'End-to-end', scope: 'App + backend API + sync', glance: 'END-TO-END', hourly: 30 },
      { name: 'UI / features', scope: 'Mobile UI-only work', glance: 'UI / FEATURES', hourly: 25 },
    ],
    examples: [
      { title: 'Example Scope: Mobile App + Backend API', body: 'Expo React Native app, Node.js/Hono API, PostgreSQL/SQLite, auth, and CI releases.', tag: 'Retainer', tone: 'status' },
      { title: 'Example Scope: Offline Sync Layer', body: 'Shared Zod sync contract, local persistence, and conflict-safe merge server endpoint.', tag: 'Hourly', tone: 'amber' },
    ],
  },
  work: {
    eyebrow: "04 / WORK I'VE SHIPPED",
    title: 'Mobile apps and sync backends built end to end.',
    link: github,
    items: [
      { tone: 'status', name: 'Logbook', status: { label: 'Shipped', tone: 'status' }, body: 'Expo Android app, Mac desktop widget, and CLI sharing one platform-free TypeScript core (@logbook/core).', link: repo('tracker-mobile', 'prajwal-hebbar-07/tracker-mobile') },
      { tone: 'amber', name: 'Anime List', status: { label: 'In progress', tone: 'amber' }, body: 'Expo 57 Android app, desktop client, and self-hosted SQLite sync server over one shared Zod sync contract + APK CI.', link: repo('anime-list', 'prajwal-hebbar-07/anime-list') },
      { tone: 'accent', name: 'GrowthOS', status: { label: 'Shipped', tone: 'status' }, body: 'Expo 57 Android/iOS app and macOS client sharing @growth-os/learning models, validators, and versioned backups.', note: 'Private monorepo · Expo 57 + SQLite' },
    ],
  },
  process: {
    eyebrow: '05 / HOW I WORK',
    title: 'Weekly testable mobile builds with live US & UK call overlap.',
    overlap: overlap.full,
    steps: [
      { title: 'Short 30-min call', body: 'Walk through screens, offline needs, and backend API requirements.' },
      { title: 'Agree scope & hours', body: 'Written deliverables and hour estimate; hourly or retainer.' },
      { title: 'Weekly installable builds', body: 'Every week: testable APK/iOS builds plus live backend endpoints.' },
      { title: 'Handover with docs', body: 'Monorepo codebase, release pipelines, and API docs your team owns.' },
    ],
  },
  about: {
    eyebrow: '06 / ABOUT',
    text: "I'm Prajwal Hebbar, a senior full-stack engineer in Bengaluru, India with nearly 5 years of experience shipping Expo React Native mobile apps, TypeScript shared cores, and Node.js + PostgreSQL/SQLite backends.",
    chips: [
      { label: 'Expo / React Native', tone: 'accent' },
      { label: 'Node.js / Hono', tone: 'status' },
      { label: 'TypeScript', tone: 'amber' },
      { label: 'SQLite / PostgreSQL', tone: 'rose' },
      { label: 'Offline Sync', tone: 'accent' },
    ],
  },
  cta: {
    title: 'Ready to ship your mobile app and backend?',
    text: ctaText,
    primary: 'Book a call',
    secondary: emailLink,
  },
  footer,
};
