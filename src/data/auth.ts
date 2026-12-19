/* ============================================================
   /auth page content: the SSO, passkeys and RBAC service offer.
   Kept apart from portfolio.ts so it stays out of the assistant's grounding.
   Rates and hours come from the owner's details; do not invent any.
   ============================================================ */

export const booking = 'https://calendly.com/prajwalhebbaras/intro';

export const meta = {
  title: 'Prajwal Hebbar — SSO, passkeys and role-based access for B2B SaaS',
  description:
    'I add SSO, passkeys, MFA and role-based access to B2B SaaS apps, so you can pass security reviews and close enterprise deals. Senior full-stack engineer in Bengaluru, India. Hourly or retainer.',
};

export const headline = {
  lead: 'I add SSO, passkeys and role-based access to B2B SaaS apps,',
  accent: 'so you can close enterprise deals without hiring a security team.',
};

export const overlap = {
  short: '7 AM to noon US Eastern, 12:00 to 17:00 UK',
  full: '5:30 PM to 10:30 PM IST (7 AM to noon US Eastern, 12:00 to 17:00 UK), and until midnight IST (1:30 PM US Eastern) with notice.',
};

export const situations = [
  {
    title: 'An enterprise deal is waiting on SSO',
    body: "The buyer's IT team wants their staff to sign in with their own identity provider over SAML or OIDC. Until then, the contract sits.",
    fix: 'I add SSO to your existing app without a rewrite, so the deal can close.',
  },
  {
    title: 'A security review asks for MFA, roles and audit logs',
    body: 'The questionnaire has rows you can’t answer “yes” to yet, and the buyer won’t move until you can.',
    fix: 'I add MFA, roles and audit logs, and document how they work, so you can answer each row and back it up.',
  },
  {
    title: 'Your login is homegrown, or your auth bill keeps growing',
    body: 'A login you built yourself is hard to trust and hard to extend. A hosted provider gets expensive as your user count grows.',
    fix: 'I migrate you to a setup you control, with a planned cutover so your users can keep signing in.',
  },
];

export const problems = [
  {
    title: 'Enterprise buyers ask for SSO',
    body: 'Their IT team wants every employee to log in through the company identity provider, over SAML or OIDC. No SSO often means no contract.',
  },
  {
    title: 'Security questionnaires',
    body: 'Long spreadsheets ask about MFA, sessions, access control and audit trails. Every “no” slows the deal down or ends it.',
  },
  {
    title: 'Messy roles and permissions',
    body: 'An admin flag works for your first customers. Enterprise accounts need teams, roles and clear limits on who can see and change what.',
  },
];

export const deliverables = [
  {
    title: 'SSO with OIDC/OAuth2 and SAML',
    body: 'Your customers’ staff sign in through their company identity provider, and their IT team controls who has access.',
  },
  {
    title: 'MFA with TOTP and passkeys',
    body: 'Authenticator-app codes and passkeys, with recovery flows so a lost phone doesn’t lock anyone out.',
  },
  {
    title: 'Roles and permissions (RBAC)',
    body: 'A role and permission model that fits how your customers’ teams work, checked on the server and not just hidden in the UI.',
  },
  {
    title: 'Audit logging',
    body: 'A record of who signed in, who changed what and when, ready to show a security reviewer.',
  },
  {
    title: 'Migrations between auth providers',
    body: 'Move between providers such as Supabase, Auth0, Keycloak and ZITADEL, or off a homegrown login, with a planned cutover.',
  },
];

// End-to-end rates only: the frontend-and-features tier does not fit a single auth service.
export const plans = [
  { name: 'Hourly', price: '$30', unit: '/hr', terms: 'Billed weekly.', fit: 'Good for an auth review or a single fix.' },
  { name: 'Weekly retainer', price: '$600', unit: '/week', terms: 'For 20 hours a week.', fit: 'Good for adding SSO and roles over a few weeks.' },
  { name: 'Monthly retainer', price: '$2,400', unit: '/month', terms: 'For 80 hours a month.', fit: 'Ongoing auth and security work.' },
];

export const examples = [
  { name: 'Auth review', length: 'about 1 week', body: 'an audit of login, sessions, roles and MFA with a written report.' },
  { name: 'SSO rollout', length: 'about 3 weeks', body: 'add OIDC/SAML SSO and roles to an existing app.' },
];

export const steps = [
  { title: 'Short call', body: 'We talk through what the buyer is asking for and how your login works today.' },
  { title: 'Agree scope and hours', body: 'I write down what I’ll build and estimate the hours. You choose hourly or a retainer.' },
  { title: 'Weekly updates', body: 'Every week you get what shipped, the hours used and what comes next.' },
  { title: 'Handover with docs', body: 'Your team gets the code and docs on how it works and how to change it.' },
];

export const stack = ['Next.js', 'Node.js', 'TypeScript', 'PostgreSQL', 'ZITADEL'];
