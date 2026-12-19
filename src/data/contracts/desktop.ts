import { ctaText, emailLink, footer, github, overlap, repo } from './shared';
import type { ContractPage } from './types';

export const desktop: ContractPage = {
  meta: {
    title: 'Prajwal Hebbar — Signed Mac and Windows desktop apps from your web app',
    description:
      'I turn your web app into a PWA or a signed Tauri 2 desktop app for Mac and Windows, with offline support and auto-updates, or build one from scratch. Hourly or retainer.',
  },
  crumb: '/desktop · Tauri 2 Services',
  navCta: 'Book a call',
  hero: {
    pill: 'MAC & WINDOWS DESKTOP APPS · TAURI 2 & OFFLINE-FIRST',
    headline: { lead: 'I turn your web app into a', accent: 'fast, signed desktop app', tail: 'for Mac and Windows, with offline support and auto-updates.' },
    lede: 'For startups that want an installable desktop version of their web app or need an offline-first tool — delivered directly by Prajwal Hebbar, Senior Full-Stack Engineer in Bengaluru (~5 years experience).',
    primary: 'Book a 30-min call (Calendly)',
    secondary: emailLink,
  },
  glance: {
    title: 'AT A GLANCE',
    rows: [
      { label: 'TARGETS', value: 'macOS & Windows (Signed)' },
      { label: 'OVERLAP', value: overlap.glance },
    ],
    stack: { label: 'CORE STACK', value: 'Tauri 2 · Rust · React · TypeScript · SQLite' },
  },
  situations: {
    eyebrow: 'SOUND FAMILIAR?',
    title: 'Ship a desktop app your users love — without bloating your stack.',
    items: [
      { label: '01 · DESKTOP DEMAND', title: 'Customers keep asking for a desktop app', fix: 'I package your existing web app for Mac and Windows, signed and auto-updating.' },
      { label: '02 · OFFLINE ACCESS', title: 'Your users need to work offline', fix: 'I add local-first storage and sync so data stays fast and safe without a connection.' },
      { label: '03 · PERFORMANCE', title: 'Your current desktop app is heavy or slow', fix: 'I rebuild it on Tauri 2, which is smaller, lighter on RAM, and faster to launch.' },
    ],
  },
  why: {
    eyebrow: '01 / WHY DESKTOP',
    title: 'Win enterprise teams and offline workflows with a real native app.',
    items: [
      { tone: 'status', label: 'OFFLINE USE', title: 'Reliable anywhere, zero tab loss', body: 'Users work smoothly on planes, field sites, or spotty Wi-Fi with local storage that syncs back cleanly.' },
      { tone: 'accent', label: 'NATIVE FEEL & SPEED', title: 'Fast startup, small footprint', body: 'Dedicated window, OS shortcuts, and native file access powered by a Rust core instead of shipping another browser.' },
      { tone: 'amber', label: 'ENTERPRISE BUYERS', title: 'Installable, signed software', body: 'Meet enterprise IT expectations with signed Mac and Windows installers they can deploy and trust.' },
    ],
  },
  deliver: {
    eyebrow: '02 / WHAT I DELIVER',
    title: 'Everything needed to ship and maintain Mac & Windows releases.',
    items: [
      { title: 'Tauri 2 Apps', body: 'Small and fast installers pairing a Rust core with your existing React / TypeScript UI.' },
      { title: 'Mac & Windows Code Signing', body: 'Apple notarization and Windows signing configured cleanly so users never hit security warnings.' },
      { title: 'Signed Auto-Updates', body: 'In-app update checks with cryptographic signature verification and silent background installs.' },
      { title: 'Offline Sync & Local-First Storage', body: 'Local SQLite persistence and reliable sync engines so users work offline without losing state.' },
      { title: 'Automated Release Pipelines', body: 'GitHub Actions workflows that build, sign, notarize, and publish desktop releases on every tag.' },
    ],
  },
  pricing: {
    eyebrow: '03 / WAYS TO WORK WITH ME',
    title: 'Hourly or retainer billing — never rigid fixed-price surprises.',
    lead: 'Three tracks, same hours. Convert an existing React app to a PWA, package that app as a desktop build, or build from scratch.',
    // Cheapest to dearest. PWA and Desktop assume the React web app already exists.
    tracks: [
      { name: 'PWA', scope: 'Convert an existing React app', glance: 'PWA', hourly: 15 },
      { name: 'Desktop', scope: 'Package an existing web app', glance: 'DESKTOP', hourly: 20 },
      { name: 'From scratch', scope: 'Build the desktop app', glance: 'FROM SCRATCH', hourly: 30 },
    ],
    examples: [
      { title: 'Example Engagement: Web app to desktop', body: 'Package an existing React app as a signed Tauri desktop app with auto-update.', tag: 'a few weeks', tone: 'status' },
    ],
  },
  work: {
    eyebrow: "04 / WORK I'VE SHIPPED",
    title: 'Public desktop and offline-first apps built and shipped on Tauri.',
    link: github,
    columns: 2,
    items: [
      { tone: 'status', name: 'LedgerFlow', status: { label: 'Shipped', tone: 'status' }, body: 'Local-first desktop expense tracker, no account, no server, no sync.', link: repo('ledger-flow') },
      { tone: 'status', name: 'Prompt Burn', status: { label: 'Shipped', tone: 'status' }, body: 'Local dashboard for OMP and Cursor token usage, shown as estimated pay-as-you-go cost; nothing leaves the machine.', link: repo('prompt-burn') },
      { tone: 'accent', name: 'Logbook', status: { label: 'Shipped', tone: 'status' }, body: 'Personal attendance and leave log, Android app, Mac desktop widget and CLI over one shared core.', link: repo('tracker-mobile') },
      { tone: 'amber', name: 'Flex State', status: { label: 'In progress', tone: 'amber' }, body: 'Offline, gamified home-workout desktop app with deterministic plans and local SQLite persistence.', link: repo('flex-state') },
    ],
  },
  process: {
    eyebrow: '05 / HOW I WORK',
    title: 'Weekly installable builds with live US & UK call overlap.',
    overlap: overlap.full,
    steps: [
      { title: 'Short 30-min call', body: 'We review your web app, desktop requirements, and offline needs.' },
      { title: 'Agree scope & hours', body: 'I write down the deliverables and hour estimate; hourly or retainer.' },
      { title: 'Weekly installable builds', body: 'Every week you get working Mac and Windows builds to install and test.' },
      { title: 'Handover with docs', body: 'Your team gets the repo, release pipeline, and signing docs.' },
    ],
  },
  about: {
    eyebrow: '06 / ABOUT',
    text: "I'm Prajwal Hebbar, a senior full-stack engineer in Bengaluru, India with nearly 5 years of experience shipping production TypeScript web apps and local-first desktop software. You work directly with the engineer building your app, offline storage, and release pipeline.",
    chips: [
      { label: 'Tauri 2', tone: 'accent' },
      { label: 'Rust', tone: 'amber' },
      { label: 'React', tone: 'accent' },
      { label: 'TypeScript', tone: 'status' },
      { label: 'React Native / Expo', tone: 'rose' },
    ],
  },
  cta: {
    title: 'Ready to ship your Mac & Windows desktop app?',
    text: ctaText,
    primary: 'Book a call',
    secondary: emailLink,
  },
  footer,
};
