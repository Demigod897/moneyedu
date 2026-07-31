/**
 * Weekly leaderboard data (LearnDaan v2). Ranked by ₹ GENERATED (giving), never by watch-time.
 * Only first names are shown (privacy). A teal "Teacher" badge marks users who've volunteered.
 * Placeholder demo data.
 */

export type PodiumEntry = { initials: string; name: string; amount: string; teacher?: boolean };

export const podium: { first: PodiumEntry; second: PodiumEntry; third: PodiumEntry } = {
  first: { initials: 'RS', name: 'Riya', amount: '₹340', teacher: true },
  second: { initials: 'AK', name: 'Aditi', amount: '₹290' },
  third: { initials: 'MJ', name: 'Manav', amount: '₹265' },
};

export const yourRank = { rank: 12, amount: '₹240', delta: '↑3' };

export type LeaderRow = {
  rank: number;
  initials: string;
  name: string;
  clips: string;
  amount: string;
  teacher?: boolean;
};

export const leaderRows: LeaderRow[] = [
  { rank: 4, initials: 'SK', name: 'Sanya K.', clips: '14 clips', amount: '₹210', teacher: true },
  { rank: 5, initials: 'VP', name: 'Vikram P.', clips: '11 clips', amount: '₹198' },
  { rank: 6, initials: 'NT', name: 'Neha T.', clips: '10 clips', amount: '₹180' },
  { rank: 7, initials: 'RJ', name: 'Rohan J.', clips: '9 clips', amount: '₹165', teacher: true },
];
