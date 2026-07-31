/**
 * Donor Dashboard "Top Contributors" data (LearnDaan v2).
 *
 * LEGAL (CLAUDE.md → design rule 10): this is a FACTUAL TRANSPARENCY REPORT, not ad inventory.
 * Companies are ranked purely by donation amount, shown in uniform plain text with NO logos —
 * position is earned by giving, never bought. Real company names are allowed under v2.
 */

export type Contributor = { rank: number; name: string; amount: string; sub: string };

export const contributors: Contributor[] = [
  { rank: 1, name: 'Scaler', amount: '₹1,20,000', sub: '3 campaigns · Pratham, iTeach' },
  { rank: 2, name: 'Persistent Systems', amount: '₹96,000', sub: '2 campaigns · Pratham' },
  { rank: 3, name: 'Kellton Tech', amount: '₹74,500', sub: '1 campaign · iTeach' },
  { rank: 4, name: 'upGrad', amount: '₹58,000', sub: '2 campaigns · Pratham' },
  { rank: 5, name: 'Zerodha Varsity', amount: '₹41,200', sub: '1 campaign · iTeach' },
  { rank: 6, name: 'Skybags', amount: '₹32,800', sub: 'In-kind · Pratham' },
];

export const donorTotal = { amount: '₹4,82,000', orgs: 14, programs: 6 };
