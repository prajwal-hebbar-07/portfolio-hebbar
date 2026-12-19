/* Copy shared by the contract pages. Kept out of portfolio.ts so it stays out of the assistant's grounding.
   These pages are sent to clients directly and are not linked from the home page. */
import { profile } from '../portfolio';
import type { Link } from './types';

export const booking = 'https://calendly.com/prajwalhebbaras/intro';
export const mailto = `mailto:${profile.email}`;

export const overlap = {
  nav: 'Overlap: 7am–12pm US Eastern · 12–5pm UK',
  glance: '7am–12pm ET · 12–5pm UK',
  full: 'Overlap: 5:30 PM to 10:30 PM IST (7 AM–noon US Eastern, 12:00–17:00 UK), and until midnight IST (1:30 PM ET) with notice.',
};

export const ctaText = `Book a 30-min call or email ${profile.email} · 5:30 PM–10:30 PM IST (7am–12pm ET / 12–5pm UK).`;

export const emailLink: Link = { label: profile.email, href: mailto };

export const footer: { left: Link[]; right: Link[] } = {
  left: [{ label: `${profile.name} · ${profile.location} (IST)` }],
  right: [
    { label: 'GitHub', href: profile.github },
    { label: 'LinkedIn', href: profile.linkedin },
    { label: 'Full Portfolio → /', href: '/' },
  ],
};

export const github = { label: `${profile.githubLabel} ↗`, href: profile.github };
/** Link to one of the GitHub repos; label defaults to the full "github.com/<user>/<repo>". */
export const repo = (name: string, label = `${profile.githubLabel}/${name}`): Link => ({
  label: `${label} ↗`,
  href: `${profile.github}/${name}`,
});
