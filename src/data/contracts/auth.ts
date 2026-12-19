import { profile } from '../portfolio';
import { emailLink, mailto, overlap } from './shared';
import type { ContractPage } from './types';

export const auth: ContractPage = {
  meta: {
    title: 'Prajwal Hebbar — SSO, passkeys and role-based access for B2B SaaS',
    description:
      'I add SSO, passkeys, MFA and role-based access to B2B SaaS apps, so you can pass security reviews and close enterprise deals. Senior full-stack engineer in Bengaluru, India. Hourly or retainer.',
  },
  crumb: '/auth · Contract Services',
  navCta: 'Book 30-min Call',
  hero: {
    pill: 'B2B SAAS AUTH CONTRACT · HOURLY OR RETAINER',
    headline: { lead: 'Add SSO, passkeys & RBAC', accent: 'so your enterprise deals close.' },
    lede: 'I wire OIDC/SAML single sign-on, MFA, server-enforced permissions, and audit logs directly into your existing B2B SaaS app — without a rewrite or hiring a dedicated security team.',
    primary: 'Book 30-min Intro Call (Calendly)',
    secondary: { label: 'Email Scope Directly', href: mailto },
    size: 'lg',
  },
  glance: {
    title: 'CONTRACT AT A GLANCE',
    rows: [
      { label: 'TIMELINE', value: 'Scoped after 30-min call' },
      { label: 'LIVE OVERLAP', value: overlap.glance },
    ],
    stack: { label: 'TARGET STACK', value: 'Next.js · Node.js · TypeScript · PostgreSQL · ZITADEL / Auth0 / Keycloak' },
  },
  situations: {
    eyebrow: '01 / WHEN TEAMS BRING ME IN',
    title: 'Three blockers keeping enterprise deals stuck — and how I resolve them.',
    items: [
      {
        label: '01 · BLOCKED DEAL',
        title: 'An enterprise buyer is waiting on SSO',
        body: 'Their IT team requires SAML or OIDC login through the company identity provider before signing.',
        fix: 'Fix: I integrate SSO into your existing app with zero rewrite so the deal closes.',
      },
      {
        label: '02 · SECURITY REVIEW',
        title: 'Questionnaire asks for MFA, roles & audit logs',
        body: 'Long vendor spreadsheets flag missing passkeys, coarse admin flags, or missing activity trails.',
        fix: 'Fix: I ship MFA, server-checked RBAC & audit logs, plus reviewer documentation.',
      },
      {
        label: '03 · MIGRATION',
        title: 'Homegrown login or rising auth bill',
        body: 'Custom auth is risky to maintain, while per-MAU vendor bills keep scaling against your margin.',
        fix: 'Fix: Planned cutover to ZITADEL, Keycloak, Auth0, or Supabase with zero lockout.',
      },
    ],
  },
  deliver: {
    eyebrow: '02 / WHAT YOU GET',
    title: 'Production-ready deliverables, shipped directly to your repo.',
    aside: 'Backed by Central Auth Service & LYIK multi-org SSO',
    items: [
      { title: 'SSO with OIDC/OAuth2 & SAML', body: 'Customers’ staff sign in via their company identity provider; IT teams manage access cleanly.' },
      { title: 'MFA with TOTP & Passkeys', body: 'Authenticator-app codes and passkeys with tested recovery flows so a lost phone never locks anyone out.' },
      { title: 'Roles & Permissions (RBAC)', body: 'Role and permission models matching real customer orgs — enforced on the server, never just hidden in UI.' },
      { title: 'Tamper-Evident Audit Logging', body: 'Structured record of who signed in, what changed, and when — ready to hand straight to security reviewers.' },
      { title: 'Auth Provider Migrations', body: 'Move cleanly between Supabase, Auth0, Keycloak, ZITADEL, or custom auth with a planned zero-downtime cutover.' },
    ],
  },
  pricing: {
    eyebrow: '03 / TRANSPARENT PRICING',
    title: 'Simple hourly or retainer terms — pick what fits your scope.',
    tracks: [
      {
        name: 'Auth',
        scope: 'SSO, MFA, RBAC and audit logs',
        glance: 'RATES',
        hourly: 30,
        fits: [
          'Best for an auth security review or a targeted fix.',
          'Ideal for weekly auth & RBAC milestones.',
          'For ongoing auth, security reviews, and multi-milestone rollouts.',
        ],
      },
    ],
    examples: [
      { title: 'Example Scope: Auth Review', body: 'Full audit of login, sessions, roles & MFA with a prioritized written report.', tag: 'Hourly', tone: 'amber' },
      { title: 'Example Scope: SSO Rollout', body: 'Add OIDC/SAML SSO, passkeys/MFA, and server-enforced RBAC to your existing app.', tag: 'Retainer', tone: 'status' },
    ],
  },
  process: {
    eyebrow: '04 / ZERO-FRICTION PROCESS',
    title: 'From first call to merged PRs in four clear steps.',
    steps: [
      { title: '30-min Intro Call', body: 'Walk through what your buyer is asking for and how your current login works.' },
      { title: 'Agree Scope & Hours', body: 'Written breakdown of deliverables and hour estimate; pick hourly or retainer.' },
      { title: 'Weekly Shipped Updates', body: 'Every week: working PRs shipped, exact hours used, and next milestone.' },
      { title: 'Handover with Docs', body: 'Clean code plus architecture and security-reviewer docs your team owns forever.' },
    ],
  },
  cta: {
    title: 'Ready to unblock your next enterprise deal?',
    text: `Direct contact: ${profile.email} · ${profile.phone} · Overlap 5:30 PM–10:30 PM IST (7am–12pm ET / 12–5pm UK).`,
    primary: 'Book 30-min Call',
    secondary: { label: 'Email Scope', href: emailLink.href },
  },
  footer: {
    left: [{ label: profile.name }, { label: 'Full Portfolio → /', href: '/' }],
    right: [{ label: 'SSO · Passkeys · MFA · RBAC · Audit Logging' }],
  },
};
