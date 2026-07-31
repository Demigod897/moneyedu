/**
 * Static community-impact and transparency content for the MVP.
 *
 * LEGAL GUARDRAILS (see CLAUDE.md → Legal Constraints). All copy here MUST stay:
 *   - collective, never individual ("Community Impact", not "Your Impact")
 *   - non-monetary at the user level (no per-clip ₹ amounts, never the word "earn")
 *   - auditable for any financial figure shown
 *   - free of real NGO names/logos until written permission is on file
 *
 * These numbers are updated manually (per MVP data strategy).
 */

export const communityImpact = {
  month: 'June 2026',
  learnersThisMonth: 1_265,
  clipsCompletedThisMonth: 18_420,
  // Collective outcome, expressed as a verifiable count — not a per-user claim.
  schoolSupplyKitsFunded: 500,
};

export const ngoStory = {
  // Placeholder until written permission to use the partner's name/logo is secured.
  partnerName: 'Partner NGO (name shown after written permission)',
  title: 'A month of learning, turned into school supplies',
  body:
    'This month, learners across LearnDaan helped fund school supply kits for children ' +
    'in government schools. Every completed clip added to a shared donation pool funded ' +
    'by corporate CSR partners. The kits include notebooks, stationery, and basic learning ' +
    'materials for a full term.',
  imageUrl: 'https://picsum.photos/seed/ngo-story/800/450',
};

/**
 * Per-user Impact dashboard stats (LearnDaan v2). PLACEHOLDER demo data — the real figures
 * come from the backend (donation/campaign records). Per-user ₹ is allowed under v2 with the
 * generated/queued wording (see CLAUDE.md → Financial & Legal Framing).
 *   - `generated*` uses "generated", never "earned".
 *   - `queued` vs `confirmed` are the donation lifecycle; never "donated" before transfer.
 */
export const userImpact = {
  generatedLabel: '₹1,470',
  generatedConcrete: "That's school supplies for 8 children this year",
  streakDays: 5,
  clipsThisMonth: 12,
  generatedThisMonthLabel: '₹360',
  childrenHelped: 4,
  vsLastMonthLabel: '+20% vs last month',
  queuedLabel: '₹60',
  queuedNote: 'transfers Monday',
  confirmedLabel: '₹1,410',
  story: {
    body: '45 children in rural Maharashtra received textbooks last month, funded by learners like you.',
    imageUrl: 'https://picsum.photos/seed/impact-story/800/300',
  },
};

export const transparency = {
  // Auditable pool figure — manually reconciled against partner disbursements.
  poolTotalLabel: '₹4,20,000',
  poolMonth: 'June 2026',
  lastDisbursementDate: '15 June 2026',
  partners: [
    { id: 'partner-1', name: 'CSR Partner (disclosed with permission)' },
    { id: 'partner-2', name: 'NGO Partner (disclosed with permission)' },
  ],
  note:
    'Every figure here is reconciled against partner records. NGO partners and CSR ' +
    'contributors are listed by name once written permission is on file.',
};
