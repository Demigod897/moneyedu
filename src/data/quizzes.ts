/**
 * One-question quiz per clip — the fraud gate between finishing a clip and the donation
 * being counted (LearnDaan v2). Framed as a low-stakes learning check, not punishment.
 * Questions come from the clip content; `correct` is the index of the right option.
 */
export type Quiz = {
  question: string;
  options: string[];
  correct: number;
};

export const QUIZZES: Record<string, Quiz> = {
  'money-01': {
    question: 'What does a budget mainly help you do?',
    options: [
      'Borrow more money',
      'Plan where your money goes',
      'Avoid spending entirely',
      'Increase your salary',
    ],
    correct: 1,
  },
  'money-02': {
    question: 'Which habit helps your savings grow over time?',
    options: [
      'Spend first, save what is left',
      'Only use credit',
      'Save a set amount first',
      'Never track your money',
    ],
    correct: 2,
  },
  'money-03': {
    question: 'UPI is mainly used to…',
    options: ['Take a loan', 'Store passwords', 'Buy shares', 'Make digital payments'],
    correct: 3,
  },
  'science-01': {
    question: 'Why does the sky look blue?',
    options: [
      'Sunlight is scattered by the atmosphere',
      'The ocean reflects onto the sky',
      'Clouds are made of blue gas',
      'The sun is blue',
    ],
    correct: 0,
  },
  'science-02': {
    question: 'In the water cycle, clouds form when water vapour…',
    options: ['Erodes', 'Condenses', 'Burns', 'Freezes solid'],
    correct: 1,
  },
  'science-03': {
    question: 'Plants make their own food through…',
    options: ['Respiration', 'Digestion', 'Photosynthesis', 'Fermentation'],
    correct: 2,
  },
  'english-01': {
    question: 'Which is a polite morning greeting?',
    options: ['Goodbye', 'See you later', 'Thanks a lot', 'Good morning'],
    correct: 3,
  },
  'english-02': {
    question: "In a job listing, 'requirements' describe…",
    options: [
      'What you need for the role',
      'The salary only',
      'The office address',
      'The company history',
    ],
    correct: 0,
  },
  'health-01': {
    question: 'A simple way to make water safer to drink is to…',
    options: ['Add sugar', 'Boil it', 'Shake it', 'Leave it in the sun'],
    correct: 1,
  },
  'health-02': {
    question: 'A balanced meal should include…',
    options: ['Only rice', 'Only sweets', 'A mix of food groups', 'Only water'],
    correct: 2,
  },
  'digital-01': {
    question: 'A common sign of an online scam is…',
    options: [
      'A boring topic',
      'Correct spelling',
      'A message from a friend',
      'Urgent pressure to act fast',
    ],
    correct: 3,
  },
  'digital-02': {
    question: 'A strong password is usually…',
    options: ['Long and hard to guess', 'Your name', '12345', 'Your birthday'],
    correct: 0,
  },
};

const FALLBACK: Quiz = {
  question: 'Which best describes what you just watched?',
  options: [
    'A free educational clip',
    'A payment form',
    'A shopping page',
    'A news bulletin',
  ],
  correct: 0,
};

export function getQuiz(clipId: string | undefined): Quiz {
  return (clipId && QUIZZES[clipId]) || FALLBACK;
}
