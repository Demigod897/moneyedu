/**
 * Active donation campaign(s) for the Home campaign bar + Campaign Detail (LearnDaan v2).
 *
 * LEGAL (CLAUDE.md → Financial & Legal Framing):
 *   - Every ₹ is collective/auditable; per-user contribution is framed "you've added / generated".
 *   - Sponsor acknowledgement is TEXT-ONLY (no logo banner — GST). `sponsorLine` is that text.
 *   - NGO named with a verified badge. These figures are updated manually for now.
 *
 * `kind`:
 *   - 'cash'    → progress measured in ₹ (raised / goal)
 *   - 'in-kind' → progress measured in a PRODUCT COUNT (unitsRaised / unitsGoal), more concrete
 */

export type Campaign = {
  id: string;
  label: string; // uppercase eyebrow, e.g. "Scaler × Pratham Campaign"
  title: string; // "Scaler × Pratham: Code for Kids"
  kind: 'cash' | 'in-kind';
  raised: number; // ₹
  goal: number; // ₹
  learners: number;
  clipsWatched: number;
  daysRunning: number;
  ngoName: string;
  ngoNote: string; // "Funds Pratham reading kits"
  sponsorLine: string; // TEXT-ONLY sponsor acknowledgement (GST-safe)
  // In-kind only:
  unitLabel?: string; // "school bags"
  unitsRaised?: number;
  unitsGoal?: number;
  clipsPerUnit?: number;
};

export const activeCampaign: Campaign = {
  id: 'scaler-pratham',
  label: 'Scaler × Pratham Campaign',
  title: 'Scaler × Pratham: Code for Kids',
  kind: 'cash',
  raised: 34_200,
  goal: 50_000,
  learners: 312,
  clipsWatched: 1_710,
  daysRunning: 14,
  ngoName: 'Pratham Education Foundation',
  ngoNote: 'Funds Pratham reading kits',
  sponsorLine: "This campaign is funded by Scaler's CSR initiative.",
};

/** An in-kind (product-count) campaign, e.g. for the Campaign Detail in-kind variant. */
export const inKindCampaign: Campaign = {
  id: 'skybags-drive',
  label: 'Skybags School Bag Drive',
  title: 'Skybags School Bag Drive',
  kind: 'in-kind',
  raised: 0,
  goal: 0,
  learners: 204,
  clipsWatched: 892,
  daysRunning: 9,
  ngoName: 'Pratham Education Foundation',
  ngoNote: 'Skybags donates the bags directly to Pratham children when the goal is reached',
  sponsorLine: "This drive is funded by Skybags' CSR initiative.",
  unitLabel: 'school bags',
  unitsRaised: 37,
  unitsGoal: 100,
  clipsPerUnit: 24,
};

/** Progress fraction 0..1 for either campaign kind. */
export function campaignFraction(c: Campaign): number {
  if (c.kind === 'in-kind' && c.unitsGoal) {
    return Math.min(1, (c.unitsRaised ?? 0) / c.unitsGoal);
  }
  return c.goal > 0 ? Math.min(1, c.raised / c.goal) : 0;
}

export function inr(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}
