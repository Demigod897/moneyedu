/**
 * Static clip catalogue for the MVP (10–15 clips, hardcoded per CLAUDE.md MVP data strategy).
 *
 * `source` selects the player implementation:
 *   - 'youtube' → videoRef is a YouTube video id (played via react-native-youtube-iframe)
 *   - 'stream'  → videoRef is an HLS/MP4 url from Cloudflare Stream / Mux (played via expo-video)
 *
 * Placeholder media: the 'stream' clips point at Mux's public HLS test stream so the
 * player is demoable; replace videoRef + thumbnailUrl with real assets before launch.
 */

export const CATEGORIES = [
  'Money Basics',
  'Science',
  'English',
  'Health',
  'Digital Skills',
] as const;

export type ClipCategory = (typeof CATEGORIES)[number];

export type VideoSource = 'youtube' | 'stream';

export type Clip = {
  id: string;
  title: string;
  description: string;
  category: ClipCategory;
  durationMin: number;
  source: VideoSource;
  /** YouTube video id when source==='youtube'; HLS/MP4 url when source==='stream'. */
  videoRef: string;
  thumbnailUrl: string;
};

const MUX_TEST_HLS = 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8';

function youtubeThumb(id: string): string {
  return `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
}
function streamThumb(seed: string): string {
  return `https://picsum.photos/seed/${seed}/640/360`;
}

export const CLIPS: Clip[] = [
  {
    id: 'money-01',
    title: 'What is a Budget?',
    description: 'A simple way to plan where your money goes each month.',
    category: 'Money Basics',
    durationMin: 6,
    source: 'stream',
    videoRef: MUX_TEST_HLS,
    thumbnailUrl: streamThumb('money-01'),
  },
  {
    id: 'money-02',
    title: 'Saving vs. Spending',
    description: 'Small habits that help your savings grow over time.',
    category: 'Money Basics',
    durationMin: 8,
    source: 'stream',
    videoRef: MUX_TEST_HLS,
    thumbnailUrl: streamThumb('money-02'),
  },
  {
    id: 'money-03',
    title: 'Understanding UPI',
    description: 'How digital payments work and how to stay safe.',
    category: 'Money Basics',
    durationMin: 7,
    source: 'youtube',
    videoRef: 'aqz-KE-bpKQ',
    thumbnailUrl: youtubeThumb('aqz-KE-bpKQ'),
  },
  {
    id: 'science-01',
    title: 'Why is the Sky Blue?',
    description: 'A quick look at how light scatters in the atmosphere.',
    category: 'Science',
    durationMin: 5,
    source: 'stream',
    videoRef: MUX_TEST_HLS,
    thumbnailUrl: streamThumb('science-01'),
  },
  {
    id: 'science-02',
    title: 'The Water Cycle',
    description: 'From clouds to rivers and back again, explained simply.',
    category: 'Science',
    durationMin: 9,
    source: 'stream',
    videoRef: MUX_TEST_HLS,
    thumbnailUrl: streamThumb('science-02'),
  },
  {
    id: 'science-03',
    title: 'How Plants Make Food',
    description: 'Photosynthesis in five clear minutes.',
    category: 'Science',
    durationMin: 6,
    source: 'youtube',
    videoRef: 'aqz-KE-bpKQ',
    thumbnailUrl: youtubeThumb('aqz-KE-bpKQ'),
  },
  {
    id: 'english-01',
    title: 'Everyday English: Greetings',
    description: 'Common phrases to start a friendly conversation.',
    category: 'English',
    durationMin: 7,
    source: 'stream',
    videoRef: MUX_TEST_HLS,
    thumbnailUrl: streamThumb('english-01'),
  },
  {
    id: 'english-02',
    title: 'Reading a Job Listing',
    description: 'Key words to look for when applying for work.',
    category: 'English',
    durationMin: 10,
    source: 'stream',
    videoRef: MUX_TEST_HLS,
    thumbnailUrl: streamThumb('english-02'),
  },
  {
    id: 'health-01',
    title: 'Clean Water at Home',
    description: 'Easy steps to keep drinking water safe.',
    category: 'Health',
    durationMin: 6,
    source: 'stream',
    videoRef: MUX_TEST_HLS,
    thumbnailUrl: streamThumb('health-01'),
  },
  {
    id: 'health-02',
    title: 'Balanced Meals on a Budget',
    description: 'Nutritious food choices that do not cost much.',
    category: 'Health',
    durationMin: 11,
    source: 'stream',
    videoRef: MUX_TEST_HLS,
    thumbnailUrl: streamThumb('health-02'),
  },
  {
    id: 'digital-01',
    title: 'Spotting Online Scams',
    description: 'Warning signs that a message or call is fake.',
    category: 'Digital Skills',
    durationMin: 8,
    source: 'stream',
    videoRef: MUX_TEST_HLS,
    thumbnailUrl: streamThumb('digital-01'),
  },
  {
    id: 'digital-02',
    title: 'Setting a Strong Password',
    description: 'Make accounts harder to break into in two minutes.',
    category: 'Digital Skills',
    durationMin: 5,
    source: 'youtube',
    videoRef: 'aqz-KE-bpKQ',
    thumbnailUrl: youtubeThumb('aqz-KE-bpKQ'),
  },
];

export const FEATURED_CLIP_ID = CLIPS[0].id;

export function getClip(id: string | undefined): Clip | undefined {
  return CLIPS.find((clip) => clip.id === id);
}

export function getClipsByCategory(category: ClipCategory): Clip[] {
  return CLIPS.filter((clip) => clip.category === category);
}

/** Next clip in catalogue order, wrapping to the start. Used for "Watch Next". */
export function getNextClip(id: string): Clip {
  const index = CLIPS.findIndex((clip) => clip.id === id);
  return CLIPS[(index + 1) % CLIPS.length];
}

/**
 * The ₹ donation a completed clip GENERATES (LearnDaan v2). Amber everywhere.
 * Scales gently with clip length (₹15–35, rounded to ₹5) so amounts vary per clip.
 *
 * LEGAL (CLAUDE.md → Financial & Legal Framing): this is "generated / queued", never
 * "earned" and never "donated" until the batch transfer to the NGO is confirmed. Funded
 * by CSR + ad/affiliate revenue — the user never pays.
 */
export function clipDonation(clip: Clip): number {
  return Math.min(35, Math.max(15, Math.round((clip.durationMin * 3) / 5) * 5));
}

/** Total ₹ a user has generated so far, from the clips they've completed. */
export function generatedFrom(completedClipIds: string[]): number {
  return completedClipIds.reduce((sum, id) => {
    const clip = getClip(id);
    return sum + (clip ? clipDonation(clip) : 0);
  }, 0);
}
