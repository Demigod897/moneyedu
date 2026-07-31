/**
 * Onboarding content (LearnDaan v2): interest chips + the NGOs shown in the Meet-Your-NGO
 * carousel. NGO names are real (v2 allows this) and always shown with a verified/80G badge.
 * Rupee-equivalence chips make each donation concrete (CLAUDE.md).
 */

export type Interest = { emoji: string; label: string };

export const INTERESTS: Interest[] = [
  { emoji: '🐍', label: 'Coding & Tech' },
  { emoji: '💰', label: 'Personal Finance' },
  { emoji: '🗣', label: 'Communication' },
  { emoji: '📊', label: 'Data & AI' },
  { emoji: '💼', label: 'Career & Interviews' },
  { emoji: '📈', label: 'Marketing' },
  { emoji: '🌐', label: 'Languages' },
  { emoji: '✏️', label: 'Design' },
  { emoji: '📚', label: 'Competitive Exams' },
];

export const MAX_INTERESTS = 3;

export type OnboardNgo = {
  id: string;
  initials: string;
  name: string;
  impact: string;
  chip1: string;
  chip2: string;
  imageUrl: string;
};

export const ONBOARD_NGOS: OnboardNgo[] = [
  {
    id: 'pratham',
    initials: 'PEF',
    name: 'Pratham Education Foundation',
    impact: '847 children in Hyderabad receive reading support through this program.',
    chip1: '₹100 = school supplies for 1 week',
    chip2: '₹1,000 = reading program for 1 year',
    imageUrl: 'https://picsum.photos/seed/pratham-ngo/700/320',
  },
  {
    id: 'iteach',
    initials: 'iT',
    name: 'iTeach Schools',
    impact: '312 students in Pune government schools attend coding labs.',
    chip1: '₹150 = a week of lab access',
    chip2: '₹2,000 = a term of coding classes',
    imageUrl: 'https://picsum.photos/seed/iteach-ngo/700/320',
  },
  {
    id: 'mad',
    initials: 'MAD',
    name: 'Make A Difference',
    impact: 'Children in shelter homes get academic support and mentoring.',
    chip1: '₹200 = a month of tutoring materials',
    chip2: '₹2,500 = a term of mentorship',
    imageUrl: 'https://picsum.photos/seed/mad-ngo/700/320',
  },
];
