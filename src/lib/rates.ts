/* ============================================================
   Contract pricing. Every price on /auth, /desktop, /ops, /web and /mobile is derived here
   from an hourly rate, so the hourly, weekly and monthly figures can never disagree.
   Formula (docs/design.md, "Contract rates"):
     weekly retainer  = hourly × 20 hrs − $50
     monthly retainer = weekly × 4 − $75   (80 hrs)
   ============================================================ */

export const RETAINER = {
  weeklyHours: 20,
  weeksPerMonth: 4,
  weeklySaving: 50,
  monthlySaving: 75,
} as const;

export interface Rates {
  hourly: number;
  weekly: number;
  monthly: number;
}

export function ratesFor(hourly: number): Rates {
  const weekly = hourly * RETAINER.weeklyHours - RETAINER.weeklySaving;
  const monthly = weekly * RETAINER.weeksPerMonth - RETAINER.monthlySaving;
  return { hourly, weekly, monthly };
}

export const usd = (n: number) => `$${n.toLocaleString('en-US')}`;

/** "$30/hr · $550/wk · $2,125/mo" for glance panels. */
export const rateLine = ({ hourly, weekly, monthly }: Rates) =>
  `${usd(hourly)}/hr · ${usd(weekly)}/wk · ${usd(monthly)}/mo`;

/** The three billing options, in column order. Terms are worded from RETAINER. */
export const plans = [
  { key: 'hourly', name: 'Hourly', unit: '/hr', terms: 'Billed weekly.' },
  {
    key: 'weekly',
    name: 'Weekly retainer',
    unit: '/week',
    terms: `${RETAINER.weeklyHours} hrs / week · Save ${usd(RETAINER.weeklySaving)} vs hourly.`,
    featured: true,
  },
  {
    key: 'monthly',
    name: 'Monthly retainer',
    unit: '/month',
    terms: `${RETAINER.weeklyHours * RETAINER.weeksPerMonth} hrs / month · Save ${usd(RETAINER.monthlySaving)} vs weekly.`,
  },
] as const satisfies readonly { key: keyof Rates; name: string; unit: string; terms: string; featured?: boolean }[];

/** Price colour per column, as in the design: hourly ink, weekly accent, monthly amber. */
export const planTone = { hourly: undefined, weekly: 'accent', monthly: 'amber' } as const;
