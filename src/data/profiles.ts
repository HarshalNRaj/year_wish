export interface ConstellationPosition {
  /** Percentage coordinates (0–100) inside the constellation SVG viewBox (1000 x 420) */
  x: number;
  y: number;
}

export interface FriendProfile {
  id: string;
  name: string;
  isDefaultName?: boolean;
  from: string;
  relationship: string;
  envelopeTitle: string;
  photoUrl: string;
  /** True only for the default anime asset whose generated file includes an outer margin */
  cropDefaultFrame?: boolean;
  photoAlt: string;
  photoCaption: string;
  yearLabel: string;
  memoryNotes: {
    label: string;
    detail: string;
  }[];
  letterParagraphs: string[];
  signOffGreeting: string;
  signOffName: string;
  finalQuote: string;
  constellation: ConstellationPosition;
  isFeatured?: boolean;
  isEmptySlot?: boolean;
}

export const TANJIRO_PORTRAIT_URL = `${import.meta.env.BASE_URL}assets/aistudio/9f966ac3e739a044341a26972545aa92_61d090ea.jpg`;

export const ANIME_PORTRAIT_URL = TANJIRO_PORTRAIT_URL;

export const NIGHT_SKY_URL = `${import.meta.env.BASE_URL}src/assets/images/capsule_night_sky_1798722451062.jpg`;

/**
 * Completely separate, standalone profile for Harshal's friend.
 * Letter copy is preserved verbatim without blending with any other profile.
 */
export const CLASSMATE_PROFILE: FriendProfile = {
  id: 'classmate-2027',
  name: 'Jain',
  isDefaultName: false,
  from: 'Harshal N Raj',
  relationship: '',
  envelopeTitle:
    'Some people show up when it matters, even without being asked twice.',
  photoUrl: TANJIRO_PORTRAIT_URL,
  cropDefaultFrame: false,
  photoAlt: 'Tanjiro',
  photoCaption: 'Tanjiro',
  yearLabel: '2026 — 2027',
  memoryNotes: [
    {
      label: 'Notes',
      detail: 'Always shared them without making a big deal out of it.',
    },
  ],
  letterParagraphs: [
    'Haii Jain!',
    "Well, here's a little appreciation for you as we step into another year!",
    "One thing I genuinely appreciate is how helpful you've been whenever I needed notes. Whenever I asked, you sent them without making a big deal out of it. Those little things really do matter.",
    'Also, thanks for actually showing up when I asked you to come for my dance performance. Reaching early just because I asked is something I genuinely appreciate.',
    "It's cool having a helpful person around. Keep doing your thing.",
    "As we welcome 2027, I wish you loads of happiness, success, good health, exciting opportunities and everything you've been working towards.",
    'May this year bring you great achievements, unforgettable experiences, lots of laughter and plenty of reasons to be proud of yourself.',
    'Keep doing well, keep smiling, and hopefully we make more good college memories!',
    'Happy New Year 2027!',
  ],
  signOffGreeting: 'Warm wishes,',
  signOffName: 'Harshal N Raj',
  finalQuote:
    'Sometimes, the smallest gestures leave the nicest impressions.',
  constellation: { x: 500, y: 185 },
  isFeatured: true,
};

/**
 * Unassigned star coordinates in the friendship constellation so users can
 * add separate future friend capsules without affecting the classmate profile.
 */
export const CONSTELLATION_OPEN_SLOTS: {
  id: string;
  label: string;
  position: ConstellationPosition;
}[] = [
  { id: 'slot-1', label: 'Add Friend', position: { x: 205, y: 235 } },
  { id: 'slot-2', label: 'Add Friend', position: { x: 345, y: 118 } },
  { id: 'slot-3', label: 'Add Friend', position: { x: 668, y: 122 } },
  { id: 'slot-4', label: 'Add Friend', position: { x: 808, y: 242 } },
];

export const CONSTELLATION_EDGES: { from: string; to: string }[] = [
  { from: 'slot-1', to: 'slot-2' },
  { from: 'slot-2', to: 'classmate-2027' },
  { from: 'classmate-2027', to: 'slot-3' },
  { from: 'slot-3', to: 'slot-4' },
];
