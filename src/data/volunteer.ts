/**
 * Volunteer feature data (LearnDaan v2, v2-c). SAFETY-CRITICAL flow.
 *
 * NON-NEGOTIABLE RULES (CLAUDE.md / build brief):
 *   - Only VERIFIED NGO partners post opportunities; no user can create one.
 *   - Never one-on-one, never unsupervised; all contact routes through the NGO.
 *   - No "orphanage"/residential framing — virtual + supervised NGO centres only.
 *   - The Safeguarding Gate cannot be skipped.
 */

export const hub = {
  fundedLabel: '₹1,470',
  hoursTaught: 12,
  sessions: 3,
  skills: 'Art & English',
};

export type Opportunity = {
  id: string;
  ngo: string;
  ngoInitials: string;
  mode: string;
  virtual: boolean;
  title: string;
  tags: string[];
};

export const opportunities: Opportunity[] = [
  {
    id: 'pratham-english',
    ngo: 'Pratham',
    ngoInitials: 'PEF',
    mode: 'Virtual',
    virtual: true,
    title: 'Teach weekly spoken English',
    tags: ['English', 'Sat 5-6pm', '6 weeks'],
  },
  {
    id: 'pratham-art',
    ngo: 'Pratham',
    ngoInitials: 'PEF',
    mode: 'Supervised centre · Hyderabad',
    virtual: false,
    title: 'Teach weekly art class to 20 children',
    tags: ['Art', 'Sat 4-5pm', '6 weeks'],
  },
  {
    id: 'iteach-math',
    ngo: 'iTeach',
    ngoInitials: 'iT',
    mode: 'Virtual',
    virtual: true,
    title: 'Basic math tutoring, grades 4-6',
    tags: ['Math', 'Sun 11am', '8 weeks'],
  },
];
